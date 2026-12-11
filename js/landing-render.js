/* ─────────────────────────────────────────────────────────────
   숏폼레시피 스튜디오 — 랜딩페이지 렌더러  (v3 · 에디토리얼 업그레이드)
   ─────────────────────────────────────────────────────────────
   같은 코드가 세 곳에서 쓰입니다.
   · 스튜디오 미리보기(PC / 휴대폰 390px) — iframe srcdoc
   · 독립 공개 페이지 lp.html?id=... (로그인 없이 열람)
   · HTML 다운로드 파일 (한 장짜리 자기완결 HTML)

   page_data 구조(표준)
   { version, name, eyebrow, tagline, theme, hero_image, trust_image,
     story{title, body}, features[{t,d}], menu[{name,price,note,meta,desc,list[],image}],
     menu_title, menu_note, price_note,
     promise{line,note}, options_title, options_note,
     options[{name,desc,price,pick,list[{t,on}]}],
     timeline_title, timeline_note, timeline[{d,t,d2}],
     faq_title, faq[{q,a}],
     process{title,note}, process_steps[{t,d,image}], car_cases[{...}],
     quote{text, from}, stats[{v,k}], badges[], palette[{c,n}],
     cta{label, href, kind}, place{address, hours, note, online_only},
     contact{phone, detail} }

   ── 구성(위에서 아래로) ─────────────────────────────────────
   상단 안내 띠(닫기 ×) → 브랜드 네비 → 큰 에디토리얼 히어로 + 대표 사진
   → 대표 스토리 → 2단 서비스 쇼케이스 → 숫자 약속 → 옵션 비교 → 일정표
   → 가격 → 후기 → FAQ → 오시는 길 → 마무리 → 푸터
   오른쪽 아래 카톡 · TOP 버튼, 하단 고정 CTA
   ───────────────────────────────────────────────────────────── */
window.LPRender = (function () {
  'use strict';

  /* ── 테마 15종 ────────────────────────────────────────────────
     색만 다른 게 아니라 layout(구성)과 제목 글꼴까지 달라집니다. */
  var THEMES = {
    cream:    { label: '크림 소나무',      note: '크림·소나무 · 필라테스·요가',        serif: true,  layout: 'editorial', bg: '#FBF7F1', swatch: ['#FBF7F1', '#22483C', '#23201B'] },
    rose:     { label: '버건디 살롱',      note: '버건디·로즈 · 네일·뷰티',            serif: true,  layout: 'review',    bg: '#FFF6F7', swatch: ['#3D1520', '#F2A7B6', '#FFF6F7'] },
    clean:    { label: '클린 네이비',      note: '화이트·네이비 · 청소·세탁·정비',      serif: false, layout: 'checklist', bg: '#FFFFFF', swatch: ['#FFFFFF', '#13294B', '#FFC93C'] },
    dark:     { label: '매거진 블랙',      note: '블랙·오렌지 · 사진관·스튜디오',       serif: false, layout: 'studio',    bg: '#0D0D11', swatch: ['#0D0D11', '#F4F1EA', '#FF5A1F'] },
    cafe:     { label: '웜 에스프레소',    note: '브라운·크림 · 카페·베이커리',         serif: true,  layout: 'banner',    bg: '#FBF4EA', swatch: ['#6B4226', '#FBF4EA', '#C9A227'] },
    interior: { label: '스톤 그레이',      note: '그레이·차콜 · 인테리어·시공',         serif: false, layout: 'architect', bg: '#F3F2EF', swatch: ['#F3F2EF', '#2E332F', '#BFB9AC'] },
    clinic:   { label: '세이지 민트',      note: '민트·세이지 · 병원·의원',             serif: false, layout: 'clinical',  bg: '#F5F9F5', swatch: ['#F5F9F5', '#2F6B57', '#CFE3D6'] },
    lawyer:   { label: '네이비 & 골드',    note: '네이비·골드 · 법률·전문직',           serif: true,  layout: 'firm',      bg: '#FAF8F2', swatch: ['#16203A', '#C9A44C', '#FAF8F2'] },
    exportcar:{ label: '테크 블루 다크',   note: '다크·블루 · 자동차·수출·장비',        serif: false, layout: 'tech',      bg: '#070C15', swatch: ['#070C15', '#4C9BFF', '#E9EFFA'] },
    flower:   { label: '소프트 피치',      note: '피치·보타니컬 · 꽃집·플라워',         serif: true,  layout: 'botanical', bg: '#FFF7F2', swatch: ['#FFF7F2', '#C06A5F', '#7E9070'] },
    stay:     { label: '내추럴 샌드',      note: '샌드·우드 · 펜션·숙소',               serif: true,  layout: 'still',     bg: '#F7F2E7', swatch: ['#F7F2E7', '#7C6547', '#2B2419'] },
    academy:  { label: '바이올렛 에이전시', note: '바이올렛·그라데이션 · 교육·클래스',   serif: false, layout: 'agency',    bg: '#F5F3FF', swatch: ['#6C5CE7', '#F5F3FF', '#191233'] },
    atelier:  { label: '아뜰리에 아이보리', note: '아이보리·먹색 · 편집숍·공방·갤러리', serif: true,  layout: 'editorial', bg: '#FCFAF6', swatch: ['#FCFAF6', '#2B2823', '#A8865C'] },
    noir:     { label: '누아르 샴페인',    note: '미드나잇·샴페인골드 · 다이닝·바',     serif: true,  layout: 'studio',    bg: '#0B0B0E', swatch: ['#0B0B0E', '#E8DCC0', '#8E7642'] },
    sage:     { label: '세이지 스파',      note: '오프화이트·딥그린 · 웰니스·스파',     serif: true,  layout: 'still',     bg: '#F7F8F5', swatch: ['#F7F8F5', '#2A3B32', '#93A88F'] }
  };

  /* ── 사진 배치 변형 3종 (2026-12-06) ───────────────────────────
     테마(색·글꼴)와 별개로 '사진을 어떻게 놓고 어떤 구조로 읽힐지'를
     고르는 축입니다. 빈 값이면 테마 기본 구성(layoutOf)을 그대로 씁니다.
       collage      비대칭 콜라주 · 다크 매거진   (다이닝·카페·숙소·스튜디오)
       metrics_grid 큰 숫자 + 3열 그리드          (의료·클린·자동차·신뢰)
       zigzag       좌우 번갈아 스텝 + 갤러리     (뷰티·운동·공방·교육) */
  var LAYOUT_VARIANTS = {
    '':           { label: '톤 기본',       note: '테마에 맞춘 구성 그대로' },
    collage:      { label: '비대칭 콜라주', note: '큰 세로 컷 + 어긋난 서브 컷 · 감성·다이닝·숙소' },
    metrics_grid: { label: '큰 숫자 · 3열', note: '수치 강조 + 시설 사진 3열 · 의료·클린·자동차' },
    zigzag:       { label: '좌우 지그재그', note: '사진과 글이 번갈아 · 뷰티·운동·공방·교육' }
  };
  function isVariant(k) { return !!(k && LAYOUT_VARIANTS[k]); }
  function isNewLayout(k) { return k === 'collage' || k === 'metrics_grid' || k === 'zigzag'; }

  /* ── 글꼴 ────────────────────────────────────────────────────
     업종 톤에 맞춰 제목체를 따로 고릅니다. 페이지 한 장마다 그 테마가
     쓰는 폰트만 내려받습니다(fontLinks). */
  var P       = '"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';
  var NSERIF  = '"Noto Serif KR","Nanum Myeongjo",serif';
  var GOWUN   = '"Gowun Batang","Noto Serif KR",serif';
  var HAHM    = '"Hahmlet","Noto Serif KR",serif';
  var MARU    = '"MaruBuri","Noto Serif KR",serif';
  var PLEX    = '"IBM Plex Sans KR","Pretendard",sans-serif';
  var CORM    = '"Cormorant Garamond","Noto Serif KR",serif';
  var BODONI  = '"Bodoni Moda","Noto Serif KR",serif';
  var MARC    = '"Marcellus","Noto Serif KR",serif';
  var ARCHIVO = '"Archivo","Pretendard",sans-serif';
  var MONTS   = '"Montserrat","Pretendard",sans-serif';
  var MONO    = '"IBM Plex Mono",ui-monospace,SFMono-Regular,Menlo,monospace';

  /* title: 제목체 / body: 본문체 / accent: 숫자·영문 장식 / gf: 구글 폰트 쿼리
     cdn: 구글에 없는 폰트(네이버 마루부리) CSS 주소 */
  var FONTS = {
    cream:    { title: NSERIF,  body: P, accent: CORM,   gf: 'Noto+Serif+KR:wght@300;400;500;600' },
    rose:     { title: GOWUN,   body: P, accent: CORM,   gf: 'Gowun+Batang:wght@400;700' },
    clean:    { title: PLEX,    body: P, accent: MONO,   gf: 'IBM+Plex+Sans+KR:wght@300;400;500;600' },
    dark:     { title: ARCHIVO, body: P, accent: MARC,   gf: 'Archivo:wght@500;600;700;800&family=Marcellus' },
    cafe:     { title: HAHM,    body: P, accent: CORM,   gf: 'Hahmlet:wght@300;400;500;600' },
    interior: { title: PLEX,    body: P, accent: MONO,   gf: 'IBM+Plex+Sans+KR:wght@200;300;400;500;600' },
    clinic:   { title: NSERIF,  body: PLEX, accent: CORM, gf: 'Noto+Serif+KR:wght@300;400;500;600&family=IBM+Plex+Sans+KR:wght@300;400;500' },
    lawyer:   { title: NSERIF,  body: PLEX, accent: MARC, gf: 'Noto+Serif+KR:wght@400;500;600&family=Marcellus' },
    exportcar:{ title: PLEX,    body: P, accent: MONO,   gf: 'IBM+Plex+Sans+KR:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500' },
    flower:   { title: MARU,    body: P, accent: GOWUN,  gf: 'Gowun+Batang:wght@400', cdn: ['https://hangeul.pstatic.net/hangeul_static/css/maru-buri.css'] },
    stay:     { title: MARU,    body: P, accent: GOWUN,  gf: 'Gowun+Batang:wght@400', cdn: ['https://hangeul.pstatic.net/hangeul_static/css/maru-buri.css'] },
    academy:  { title: MONTS,   body: P, accent: MONTS,  gf: 'Montserrat:wght@500;600;700;800' },
    atelier:  { title: CORM,    body: P, accent: NSERIF, gf: 'Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400&family=Noto+Serif+KR:wght@300;400;500' },
    noir:     { title: BODONI,  body: P, accent: NSERIF, gf: 'Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Noto+Serif+KR:wght@300;400' },
    sage:     { title: GOWUN,   body: P, accent: NSERIF, gf: 'Gowun+Batang:wght@400&family=Noto+Serif+KR:wght@300;400' }
  };

  function themeOf(name) { return THEMES[name] ? name : 'cream'; }
  function layoutOf(name) { var t = THEMES[themeOf(name)]; return (t && t.layout) || 'editorial'; }
  /* 영업형(sales) 시안은 색·글꼴과 함께 구성도 에디토리얼로 통일합니다.
     (원래 테마의 architect/firm/tech 구성이 남으면 어두운 히어로가 덮여
      웜 아이보리 톤이 깨집니다.) */
  function layoutOfP(p) {
    if (p && p.sales) return 'editorial';                 /* 영업형 3종은 고정 */
    if (p && isVariant(p.layout)) return p.layout;        /* 고른 사진 배치 */
    return layoutOf(p && p.theme);
  }
  function fontOf(name) { return FONTS[themeOf(name)] || FONTS.cream; }

  /* lp.html · 다운로드 파일이 쓰는 한 장짜리 링크 (구글 폰트)
     객체(page)를 넘기면 영업형(sales) 시안의 명조까지 함께 불러옵니다. */
  var SALES_GF = 'Noto+Serif+KR:wght@300;400;500;600';
  function pageOfArg(name) {
    if (name && typeof name === 'object') return name;
    return { theme: name, sales: false };
  }
  function fontHref(name) {
    var p = pageOfArg(name);
    var f = fontOf(p.theme);
    var gf = f.gf;
    if ((p.sales || p.salesTheme) && gf.indexOf('Noto+Serif+KR') < 0) gf = SALES_GF + '&family=' + gf;
    return 'https://fonts.googleapis.com/css2?family=' + gf + '&display=swap';
  }
  /* 문서에 실제로 넣는 폰트 링크 목록 (구글 + 네이버 CDN) */
  function fontLinks(name) {
    var p = pageOfArg(name);
    var f = fontOf(p.theme);
    var out = [fontHref(p)];
    if (f.cdn) out = out.concat(f.cdn);
    return out;
  }

  /* 페이지 배경색 — 영업형 시안은 웜 아이보리 고정 */
  function pageBg(page) {
    var p = page || {};
    if (p.sales || p.salesTheme) return '#F8F6F2';
    return (THEMES[themeOf(p.theme)] && THEMES[themeOf(p.theme)].bg) || '#FBF7F1';
  }

  /* 테마별 버튼 모서리 — 각도만 봐도 사이트가 달라 보이게 */
  var BTN_R = {
    cream: 2, rose: 999, clean: 3, dark: 0, cafe: 10, interior: 2,
    clinic: 999, lawyer: 3, exportcar: 6, flower: 999, stay: 2, academy: 999,
    atelier: 0, noir: 0, sage: 12
  };

  /* 업종별 기본 예시 사진 — 사용자가 사진을 올리지 않았을 때만 쓰고,
     화면에는 항상 '예시 사진'이라고 표시합니다. */
  var EXAMPLE_PHOTOS = {
    cream: 'pilates', rose: 'nail', clean: 'laundry', dark: 'frame09',
    cafe: 'cafe', interior: 'interior', clinic: 'clinic', lawyer: 'lawyer',
    exportcar: 'exportcar', flower: 'flower', stay: 'stay', academy: 'academy',
    atelier: 'flower', noir: 'cafe', sage: 'pilates'
  };

  /* 중고차 사례 4컷 */
  var CAR_SLOTS = [
    { k: 'front',  label: '전면 전신',        pos: '50% 50%' },
    { k: 'side',   label: '측면·후면',        pos: '18% 62%' },
    { k: 'dash',   label: '계기판',           pos: '50% 82%' },
    { k: 'engine', label: '엔진룸·손상 부위', pos: '78% 30%' }
  ];
  var CAR_POS = { front: '50% 50%', side: '18% 62%', dash: '50% 82%', engine: '78% 30%' };

  /* 랜딩 레퍼런스 업종 분류 */
  var LP_CATS = [
    { k: 'all',         label: '전체',            note: '업종 전체' },
    { k: 'trust',       label: '신뢰·상담형',      note: '변호사·세무사·노무사' },
    { k: 'premium',     label: '프리미엄 의료형',   note: '피부과·성형외과·의원' },
    { k: 'beforeafter', label: '전후·사례형',      note: '인테리어·시공' },
    { k: 'evidence',    label: '사례·증거형',      note: '중고차·수출' },
    { k: 'beauty',      label: '뷰티·웰니스형',    note: '네일·필라테스' },
    { k: 'agency',      label: '제작·대행형',      note: '영상·웹 제작사' },
    { k: 'life',        label: '일상·체험형',      note: '카페·꽃집·펜션·교육' }
  ];

  var PHOTO_KEYS = { pilates: 1, nail: 1, laundry: 1, frame09: 1, cafe: 1, interior: 1, clinic: 1, lawyer: 1, exportcar: 1, flower: 1, stay: 1, academy: 1 };

  function assetUrl(theme, opts, key) {
    var k = (key && PHOTO_KEYS[key]) ? key : (EXAMPLE_PHOTOS[theme] || EXAMPLE_PHOTOS.cream);
    var p = 'assets/lp/' + k + '.jpg';
    if (opts && opts.baseUrl) {
      try { return new URL(p, opts.baseUrl).href; } catch (e) {}
    }
    return p;
  }

  /* 업종 태그 → 기본 톤 + 기본 강점 3개 (위저드 2번 질문에서 자동 적용) */
  var CATEGORY_PRESETS = {
    '식당·카페': { theme: 'cafe', layout: 'collage', features: [
      { t: '매일 아침 재료 손질', d: '그날 쓸 재료만 그날 준비합니다.' },
      { t: '단골이 고르는 메뉴', d: '처음 오셔도 실패 없는 메뉴부터 알려 드려요.' },
      { t: '예약·단체 가능', d: '인원과 시간을 미리 알려 주시면 자리를 잡아 둡니다.' }
    ] },
    '뷰티·네일': { theme: 'rose', layout: 'zigzag', features: [
      { t: '1:1 예약제', d: '시간이 겹치지 않게 한 분씩만 받습니다.' },
      { t: '상담 먼저', d: '원하는 느낌을 사진으로 보여 주시면 같이 잡아 드려요.' },
      { t: '오래 가는 시술', d: '다음 달까지 버티는 걸 기준으로 합니다.' }
    ] },
    '병원·의원': { theme: 'clinic', layout: 'metrics_grid', features: [
      { t: '충분한 진료 시간', d: '궁금한 것을 다 물어보실 수 있게 시간을 잡습니다.' },
      { t: '설명부터', d: '치료보다 왜 그런지 이해하는 게 먼저라고 생각합니다.' },
      { t: '예약제 운영', d: '기다리는 시간을 줄였습니다.' }
    ] },
    '쇼핑몰·제품': { theme: 'cream', layout: 'zigzag', features: [
      { t: '직접 고른 상품만', d: '팔아야 해서 넣은 물건은 없습니다.' },
      { t: '꼼꼼한 포장', d: '받았을 때 기분 좋은 포장으로 보냅니다.' },
      { t: '교환·환불 안내', d: '기준을 미리 분명하게 알려 드립니다.' }
    ] },
    '교육·클래스': { theme: 'academy', layout: 'zigzag', features: [
      { t: '소수 정원', d: '한 명씩 손 봐 드릴 수 있는 인원만 받습니다.' },
      { t: '따라 할 수 있게', d: '설명보다 직접 해 보는 시간을 더 잡습니다.' },
      { t: '수업 후 피드백', d: '끝나고 무엇을 고치면 되는지 알려 드려요.' }
    ] },
    '전문직·상담': { theme: 'lawyer', layout: 'zigzag', features: [
      { t: '첫 상담 충분히', d: '사건을 정리하는 데 필요한 시간을 넉넉히 씁니다.' },
      { t: '쉬운 말로 설명', d: '어려운 용어 대신 실제로 무슨 일이 생기는지 말씀드립니다.' },
      { t: '진행 상황 공유', d: '어디까지 됐는지 수시로 알려 드립니다.' }
    ] },
    '운동·스튜디오': { theme: 'cream', layout: 'zigzag', features: [
      { t: '소수 정예', d: '한 타임 인원을 제한하고 한 명씩 봅니다.' },
      { t: '처음인 분 배려', d: '기초부터, 무리하지 않는 선에서 시작합니다.' },
      { t: '자세 교정', d: '동작 개수보다 정확한 자세를 먼저 봅니다.' }
    ] },
    '영상·숏폼 제작': { theme: 'dark', layout: 'collage', features: [
      { t: '기획부터', d: '무엇을 말할지 정하는 것부터 같이 합니다.' },
      { t: '촬영·편집 한 팀', d: '중간에 다른 사람에게 넘기지 않습니다.' },
      { t: '수정 2회 포함', d: '마음에 들 때까지 두 번은 고쳐 드립니다.' }
    ] },
    '펜션·숙소': { theme: 'stay', layout: 'collage', features: [
      { t: '한 팀만', d: '다른 손님과 마주치지 않는 독채입니다.' },
      { t: '직접 관리', d: '청소와 정리는 주인이 직접 합니다.' },
      { t: '조용한 자리', d: '번화가에서 떨어져 있어 밤이 조용합니다.' }
    ] },
    '꽃집·플라워': { theme: 'flower', layout: 'zigzag', features: [
      { t: '당일 준비', d: '오전 주문은 오후에 받으실 수 있어요.' },
      { t: '꽃 상태 확인', d: '보내기 전에 사진으로 먼저 보여 드립니다.' },
      { t: '예산 맞춤', d: '금액 말씀해 주시면 그 안에서 제일 낫게 짭니다.' }
    ] },
    '인테리어·시공': { theme: 'interior', layout: 'zigzag', features: [
      { t: '추가금 없는 견적', d: '처음 드린 견적에서 금액이 바뀌지 않습니다.' },
      { t: '직영 팀', d: '중간에 다른 업체로 넘기지 않습니다.' },
      { t: '일정 공유', d: '매일 어디까지 했는지 사진으로 알려 드려요.' }
    ] },
    '자동차·정비': { theme: 'dark', layout: 'metrics_grid', features: [
      { t: '교체 전 확인', d: '무엇이 왜 필요한지 보여 드리고 진행합니다.' },
      { t: '순정·호환 선택', d: '둘 다 견적 내어 고르시게 합니다.' },
      { t: '작업 사진', d: '들어낸 부품과 작업 전후를 남겨 드립니다.' }
    ] },
    '자동차·중고차': { theme: 'exportcar', layout: 'metrics_grid', features: [
      { t: '실물 4컷 공개', d: '전면·측면·계기판·엔진룸을 찍은 그대로 올립니다.' },
      { t: '가격 이유 설명', d: '왜 이 가격인지 이력과 함께 알려 드립니다.' },
      { t: '말소·이전 서류 대행', d: '서류를 한 창구에서 처리합니다.' }
    ] },
    '자동차·수출': { theme: 'exportcar', layout: 'metrics_grid', features: [
      { t: '서류 일괄 대행', d: '말소·수출신고·통관을 한 창구에서 처리합니다.' },
      { t: '단계별 알림', d: '어디까지 진행됐는지 사진과 서류로 알려 드립니다.' },
      { t: '일정 맞춘 선적', d: '항구와 선사 일정을 비교해 잡아 드립니다.' }
    ] },
    '청소·이사·생활': { theme: 'clean', layout: 'metrics_grid', features: [
      { t: '방문 전 견적', d: '집 상태를 보고 정확한 금액을 먼저 드립니다.' },
      { t: '직접 하는 청소', d: '알바를 쓰지 않고 팀이 직접 합니다.' },
      { t: '재방문 책임', d: '빠진 곳은 다시 가서 해 드립니다.' }
    ] },
    '반려동물': { theme: 'cream', layout: 'zigzag', features: [
      { t: '한 마리씩', d: '예약제로 한 아이만 봅니다.' },
      { t: '사진 보고', d: '관리 중 모습을 사진으로 보내 드립니다.' },
      { t: '무리하지 않게', d: '아이가 싫어하면 중간에 멈춥니다.' }
    ] },
    '사진관·웨딩': { theme: 'dark', layout: 'collage', features: [
      { t: '하루 한 팀', d: '스튜디오 전체를 한 팀이 씁니다.' },
      { t: '보정 최소화', d: '얼굴은 그대로, 빛과 톤만 정리합니다.' },
      { t: '원본 제공', d: '촬영 원본을 모두 드립니다.' }
    ] },
    '여행·체험': { theme: 'clean', layout: 'collage', features: [
      { t: '소규모 진행', d: '한 번에 적은 인원만 모십니다.' },
      { t: '현장 결제 가능', d: '예약금 없이 오셔도 됩니다.' },
      { t: '우천 시 안내', d: '날씨가 안 좋으면 미리 연락 드립니다.' }
    ] }
  };

  var CTA_TYPES = ['예약하기', '문의하기', '구매하기', '찾아오기'];

  /* 업종별 '메뉴' 섹션 제목 */
  var MENU_TITLES = {
    '식당·카페': '대표 메뉴와 가격', '뷰티·네일': '시술 메뉴', '병원·의원': '진료 항목',
    '쇼핑몰·제품': '상품과 가격', '교육·클래스': '과정과 수강료', '전문직·상담': '상담·수임 항목',
    '운동·스튜디오': '수업 안내', '영상·숏폼 제작': '작업 항목과 가격', '펜션·숙소': '요금 안내',
    '꽃집·플라워': '꽃다발·꽃바구니', '인테리어·시공': '시공 항목과 기준 금액', '자동차·정비': '정비 항목',
    '자동차·중고차': '매물과 가격', '자동차·수출': '대행 항목과 금액', '청소·이사·생활': '서비스 요금',
    '반려동물': '이용 요금', '사진관·웨딩': '촬영 상품', '여행·체험': '체험 프로그램'
  };

  /* 네비 메뉴에 쓸 업종별 짧은 이름 */
  var NAV_WORDS = {
    '식당·카페': '메뉴', '뷰티·네일': '시술', '병원·의원': '진료', '쇼핑몰·제품': '상품',
    '교육·클래스': '과정', '전문직·상담': '업무 분야', '운동·스튜디오': '수업', '영상·숏폼 제작': '작업',
    '펜션·숙소': '객실', '꽃집·플라워': '꽃', '인테리어·시공': '시공 분야', '자동차·정비': '정비',
    '자동차·중고차': '매물', '자동차·수출': '수출', '청소·이사·생활': '서비스', '반려동물': '이용',
    '사진관·웨딩': '촬영', '여행·체험': '체험'
  };

  /* ── 업종별 기본 예시 (2026-12-09) ──────────────────────────────
     위저드 '예시로 채우기'와, 자동으로 채우는 세 블록에 씁니다.
       MENU_EXAMPLES  Service — 01·02 번호 + 항목명 + 가격 + 짧은 설명
       PROMISE_PRESETS Promise — 01 확인 → 02 맞춤 → 03 마무리
       FAQ_PRESETS     FAQ — 업종별 핵심 질문 3개(+가격·연락처는 자동)
     대표님이 직접 적은 값이 있으면 언제나 그 값이 먼저입니다. */
  var MENU_EXAMPLES = {
    '식당·카페': [
      { name: '대표 메뉴', price: '9,000원', desc: '가장 많이 나가는 메뉴입니다. 처음 오시면 여기서 시작하세요.' },
      { name: '세트 메뉴', price: '13,000원', desc: '대표 메뉴에 사이드와 음료를 더한 구성입니다.' },
      { name: '단체·예약', price: '별도 문의', desc: '인원과 시간을 알려 주시면 자리를 잡아 둡니다.' }
    ],
    '뷰티·네일': [
      { name: '기본 시술', price: '50,000원', desc: '처음 오시면 상담 뒤 기본 시술부터 권해 드립니다.' },
      { name: '추천 시술', price: '90,000원', desc: '가장 많이 받는 구성입니다.' },
      { name: '정기 관리', price: '별도 문의', desc: '주기와 상태를 보고 맞춰 안내합니다.' }
    ],
    '병원·의원': [
      { name: '초진 상담', price: '30,000원', desc: '증상을 듣고 필요한 검사를 정합니다.' },
      { name: '기본 검사', price: '60,000원', desc: '상담 뒤 필요한 항목만 진행합니다.' },
      { name: '경과 관찰', price: '별도 문의', desc: '치료 뒤 상태를 보고 다음 일정을 잡습니다.' }
    ],
    '쇼핑몰·제품': [
      { name: '대표 상품', price: '29,000원', desc: '가장 많이 팔리는 상품입니다.' },
      { name: '세트 상품', price: '49,000원', desc: '두 개를 함께 담은 구성입니다.' },
      { name: '선물 포장', price: '3,000원', desc: '받는 분께 바로 보낼 수 있게 포장합니다.' }
    ],
    '교육·클래스': [
      { name: '1회 체험', price: '30,000원', desc: '들어 보고 결정하실 수 있는 한 번 수업입니다.' },
      { name: '4주 과정', price: '120,000원', desc: '기초부터 한 달 동안 이어지는 과정입니다.' },
      { name: '1:1 수업', price: '별도 문의', desc: '목표에 맞춰 시간을 따로 잡습니다.' }
    ],
    '전문직·상담': [
      { name: '첫 상담', price: '50,000원', desc: '사건을 정리하고 방향을 잡는 상담입니다.' },
      { name: '사건 수임', price: '별도 문의', desc: '범위를 확인한 뒤 비용을 정리해 드립니다.' },
      { name: '서류 검토', price: '100,000원', desc: '계약서·내용증명을 미리 살펴 드립니다.' }
    ],
    '운동·스튜디오': [
      { name: '체험 수업', price: '20,000원', desc: '수업 분위기를 먼저 볼 수 있는 한 번입니다.' },
      { name: '10회권', price: '250,000원', desc: '일주일에 두 번, 한 달 반 분량입니다.' },
      { name: '1:1 PT', price: '별도 문의', desc: '목표와 상태에 맞춰 시간을 잡습니다.' }
    ],
    '영상·숏폼 제작': [
      { name: '랜딩 1장', price: '99,000원', desc: '업종 톤에 맞춘 원페이지입니다.' },
      { name: '랜딩 + 릴스 2편', price: '290,000원', desc: '영상과 페이지 첫 문장을 맞춥니다.' },
      { name: '랜딩 + 릴스 5편', price: '590,000원', desc: '기획안과 촬영표까지 문서로 드립니다.' }
    ],
    '펜션·숙소': [
      { name: '기준 객실', price: '120,000원', desc: '2인 기준, 주중 요금입니다.' },
      { name: '복층 객실', price: '180,000원', desc: '4인까지 머무실 수 있습니다.' },
      { name: '주말·성수기', price: '별도 문의', desc: '날짜에 따라 요금이 달라집니다.' }
    ],
    '꽃집·플라워': [
      { name: '꽃다발', price: '35,000원', desc: '예산에 맞춰 그날 꽃으로 짭니다.' },
      { name: '꽃바구니', price: '70,000원', desc: '개업·행사에 많이 보내십니다.' },
      { name: '정기 꽃 배송', price: '별도 문의', desc: '주기와 예산을 정해 두고 보내 드립니다.' }
    ],
    '인테리어·시공': [
      { name: '도배', price: '실측 후 견적', desc: '벽 상태와 면적을 보고 금액을 정합니다.' },
      { name: '장판·강마루', price: '실측 후 견적', desc: '자재를 고르신 뒤 견적을 드립니다.' },
      { name: '부분 시공', price: '별도 문의', desc: '한 곳만 손보는 작업도 합니다.' }
    ],
    '자동차·정비': [
      { name: '엔진오일 교환', price: '80,000원', desc: '차량에 맞는 오일로 교환합니다.' },
      { name: '타이어 교체', price: '별도 문의', desc: '사이즈와 브랜드를 골라 견적 드립니다.' },
      { name: '점검', price: '30,000원', desc: '이상이 없는지 먼저 확인합니다.' }
    ],
    '자동차·중고차': [
      { name: '2019 K5 1.6T', price: '1,250만원', desc: '실물 4컷과 이력을 함께 올립니다.' },
      { name: '2020 쏘렌토', price: '2,300만원', desc: '주행 거리와 정비 이력을 확인해 주세요.' },
      { name: '매물 문의', price: '별도 문의', desc: '원하시는 차종을 알려 주시면 찾아 드립니다.' }
    ],
    '자동차·수출': [
      { name: '말소·수출신고', price: '대행 문의', desc: '서류를 한 창구에서 처리합니다.' },
      { name: '통관', price: '대행 문의', desc: '국가별 서류를 확인해 진행합니다.' },
      { name: '선적', price: '별도 문의', desc: '배 일정에 맞춰 잡아 드립니다.' }
    ],
    '청소·이사·생활': [
      { name: '입주 청소', price: '200,000원', desc: '면적과 오염도에 따라 달라집니다.' },
      { name: '이사 청소', price: '150,000원', desc: '짐을 뺀 뒤 한 번에 정리합니다.' },
      { name: '정기 청소', price: '별도 문의', desc: '주기와 범위를 정해 진행합니다.' }
    ],
    '반려동물': [
      { name: '목욕', price: '40,000원', desc: '아이 크기에 따라 달라집니다.' },
      { name: '전체 미용', price: '70,000원', desc: '견종과 털 상태에 맞춰 자릅니다.' },
      { name: '장기 위탁', price: '별도 문의', desc: '맡기실 날짜와 아이 상태를 알려 주세요.' }
    ],
    '사진관·웨딩': [
      { name: '프로필 촬영', price: '150,000원', desc: '보정본 5장과 원본을 드립니다.' },
      { name: '가족 촬영', price: '250,000원', desc: '인원과 시간에 따라 달라집니다.' },
      { name: '웨딩 촬영', price: '별도 문의', desc: '일정과 장소를 먼저 정합니다.' }
    ],
    '여행·체험': [
      { name: '기본 프로그램', price: '35,000원', desc: '한 번에 적은 인원으로 진행합니다.' },
      { name: '가족 프로그램', price: '별도 문의', desc: '인원에 맞춰 시간을 조절합니다.' },
      { name: '단체 체험', price: '별도 문의', desc: '날짜와 인원을 알려 주시면 맞춰 드립니다.' }
    ]
  };

  /* Promise — 01 확인 → 02 맞춤 → 03 마무리 */
  var PROMISE_PRESETS = {
    '식당·카페': [
      { t: '확인', d: '예약 인원과 시간, 못 드시는 재료가 있는지 먼저 확인합니다.' },
      { t: '맞춤', d: '그날 준비된 재료와 손님 취향에 맞춰 메뉴를 권해 드립니다.' },
      { t: '마무리', d: '식사 뒤에 불편했던 점을 여쭙고 다음 방문에 반영합니다.' }
    ],
    '뷰티·네일': [
      { t: '확인', d: '원하는 느낌을 사진으로 보고 지금 상태를 먼저 확인합니다.' },
      { t: '맞춤', d: '머리·손톱 상태에 맞춰 시술을 조절하고, 불편하면 중간에 멈춥니다.' },
      { t: '마무리', d: '집에서 관리하는 방법과 다음 시술 시기를 알려 드립니다.' }
    ],
    '병원·의원': [
      { t: '확인', d: '증상과 지금 드시는 약, 이전 진료 기록을 먼저 확인합니다.' },
      { t: '맞춤', d: '검사 결과를 보고 치료 방향을 쉬운 말로 설명해 드립니다.' },
      { t: '마무리', d: '다음 방문 일정과 집에서 챙길 것을 정리해 드립니다.' }
    ],
    '쇼핑몰·제품': [
      { t: '확인', d: '주문 전에 상품 상태와 배송 일정을 확인합니다.' },
      { t: '맞춤', d: '쓰임에 맞춰 사이즈와 구성을 함께 골라 드립니다.' },
      { t: '마무리', d: '받으신 뒤 상태를 확인하고 교환·환불 기준을 안내합니다.' }
    ],
    '교육·클래스': [
      { t: '확인', d: '배우려는 목표와 지금 수준을 먼저 확인합니다.' },
      { t: '맞춤', d: '목표에 맞춰 과정과 속도를 조절합니다.' },
      { t: '마무리', d: '수업 뒤에 무엇을 고치면 되는지 피드백을 드립니다.' }
    ],
    '전문직·상담': [
      { t: '확인', d: '지금까지의 경과와 오간 자료를 먼저 정리합니다.' },
      { t: '맞춤', d: '가능한 방향과 비용, 걸리는 시간을 함께 설명합니다.' },
      { t: '마무리', d: '진행 상황을 수시로 알려 드리고, 끝나면 서류를 정리해 드립니다.' }
    ],
    '운동·스튜디오': [
      { t: '확인', d: '지금 몸 상태와 운동 경험을 먼저 확인합니다.' },
      { t: '맞춤', d: '무리하지 않는 선에서 동작과 강도를 맞춥니다.' },
      { t: '마무리', d: '집에서 할 수 있는 동작과 다음 목표를 정해 드립니다.' }
    ],
    '영상·숏폼 제작': [
      { t: '확인', d: '지금 쓰는 채널과 남기고 싶은 한 문장을 먼저 확인합니다.' },
      { t: '맞춤', d: '업종과 목표에 맞춰 후킹과 구성을 고릅니다.' },
      { t: '마무리', d: '영상과 페이지를 같은 말로 맞춰 넘기고 원본까지 인계합니다.' }
    ],
    '펜션·숙소': [
      { t: '확인', d: '예약 인원과 도착 시간을 먼저 확인합니다.' },
      { t: '맞춤', d: '인원과 목적에 맞춰 객실을 안내합니다.' },
      { t: '마무리', d: '머무시는 동안 불편한 점이 없는지 한 번 여쭙습니다.' }
    ],
    '꽃집·플라워': [
      { t: '확인', d: '누구에게 보내는지, 예산과 분위기를 먼저 확인합니다.' },
      { t: '맞춤', d: '그날 들어온 꽃으로 가능한 구성 중에 골라 드립니다.' },
      { t: '마무리', d: '보내기 전 사진으로 보여 드리고, 받으신 뒤 상태를 확인합니다.' }
    ],
    '인테리어·시공': [
      { t: '확인', d: '현장 상태와 원하시는 범위를 먼저 확인합니다.' },
      { t: '맞춤', d: '예산에 맞춰 자재와 공정을 골라 견적을 드립니다.' },
      { t: '마무리', d: '마감 상태를 함께 보고, 하자가 생기면 다시 봐 드립니다.' }
    ],
    '자동차·정비': [
      { t: '확인', d: '증상과 이전 정비 이력을 먼저 확인합니다.' },
      { t: '맞춤', d: '필요한 작업과 그 이유를 보여 드리고 진행합니다.' },
      { t: '마무리', d: '들어낸 부품과 작업 사진을 남겨 드립니다.' }
    ],
    '자동차·중고차': [
      { t: '확인', d: '차량 이력과 실제 상태를 먼저 확인합니다.' },
      { t: '맞춤', d: '예산과 용도에 맞춰 매물을 골라 드립니다.' },
      { t: '마무리', d: '이전·말소 서류를 정리해 넘겨 드립니다.' }
    ],
    '자동차·수출': [
      { t: '확인', d: '차량 정보와 수출 가능 여부를 먼저 확인합니다.' },
      { t: '맞춤', d: '서류와 배 일정에 맞춰 진행 순서를 잡습니다.' },
      { t: '마무리', d: '선적까지 단계별로 사진과 서류로 알려 드립니다.' }
    ],
    '청소·이사·생활': [
      { t: '확인', d: '집 상태와 원하시는 범위를 먼저 확인합니다.' },
      { t: '맞춤', d: '범위에 맞춰 인원과 시간을 정하고 견적을 드립니다.' },
      { t: '마무리', d: '끝난 뒤 함께 확인하고, 빠진 곳은 다시 해 드립니다.' }
    ],
    '반려동물': [
      { t: '확인', d: '아이의 성격과 건강 상태를 먼저 확인합니다.' },
      { t: '맞춤', d: '아이가 싫어하지 않는 방식으로 맞춰 진행합니다.' },
      { t: '마무리', d: '관리 중 사진과 집에서 챙길 것을 알려 드립니다.' }
    ],
    '사진관·웨딩': [
      { t: '확인', d: '원하시는 분위기와 촬영 목적을 먼저 확인합니다.' },
      { t: '맞춤', d: '그 분위기에 맞춰 배경과 빛을 잡습니다.' },
      { t: '마무리', d: '보정본과 원본을 한 번에 전달해 드립니다.' }
    ],
    '여행·체험': [
      { t: '확인', d: '인원과 원하시는 체험을 먼저 확인합니다.' },
      { t: '맞춤', d: '날씨와 현장 사정에 맞춰 순서를 조절합니다.' },
      { t: '마무리', d: '끝난 뒤 불편했던 점을 여쭙고 다음에 반영합니다.' }
    ]
  };

  /* FAQ — 확인되지 않은 운영 사실은 단정하지 않고, 페이지에 있는 정보로 답합니다. */
  var FAQ_PRESETS = {
    '식당·카페': [
      { q: '예약 없이 가도 되나요?', a: '예약은 필수가 아닙니다.\n단체나 주말 저녁처럼 인원이 많은 때는 미리 연락 주시면 자리를 잡아 두겠습니다.' },
      { q: '메뉴와 가격은 어디서 보나요?', a: '페이지 위의 대표 메뉴에서 가격과 함께 보실 수 있습니다.\n그날 준비된 메뉴는 매장에서 다시 안내해 드립니다.' },
      { q: '위치와 영업시간은 어디에 있나요?', a: '페이지 아래 오시는 길에 주소와 여는 시간을 적어 두었습니다.\n휴무일은 방문 전에 한 번 확인해 주세요.' }
    ],
    '뷰티·네일': [
      { q: '처음인데 어떤 시술을 받아야 할지 모르겠어요', a: '원하시는 느낌을 사진으로 보여 주시면 상담 뒤에 정해 드립니다.\n처음이시면 기본 시술부터 권해 드립니다.' },
      { q: '시술 시간은 얼마나 걸리나요?', a: '시술마다 다릅니다.\n예약하실 때 어떤 시술인지 알려 주시면 걸리는 시간까지 함께 안내해 드립니다.' },
      { q: '당일 예약도 되나요?', a: '되는 날이 더 많지만, 주말은 미리 잡아 두시는 편이 좋습니다.\n전화로 그날 자리가 있는지 확인해 주세요.' }
    ],
    '병원·의원': [
      { q: '예약하고 가야 하나요?', a: '예약제로 운영하고 있습니다.\n전화로 시간을 잡으시면 기다리는 시간을 줄일 수 있습니다.' },
      { q: '첫 방문에 무엇을 준비해야 하나요?', a: '신분증과 지금 드시는 약이 있으면 가져오시면 됩니다.\n궁금한 점은 적어 오시면 놓치지 않습니다.' },
      { q: '진료비는 어떻게 확인하나요?', a: '항목과 범위에 따라 달라집니다.\n페이지의 진료 항목에서 기준 금액을 보시고, 상담에서 정확한 금액을 안내받으세요.' }
    ],
    '쇼핑몰·제품': [
      { q: '배송은 얼마나 걸리나요?', a: '상품마다 다릅니다.\n주문 전에 상품 안내의 배송 문구를 확인해 주세요.' },
      { q: '교환·환불이 되나요?', a: '가능합니다.\n받으신 뒤 상태를 확인하고 문의 주시면 순서대로 안내해 드립니다.' },
      { q: '품절이면 어떻게 되나요?', a: '다시 들어오는 날이 정해지면 알려 드립니다.\n원하시면 들어오는 대로 연락드립니다.' }
    ],
    '교육·클래스': [
      { q: '처음인데 따라갈 수 있을까요?', a: '기초부터 시작합니다.\n한 명씩 봐 드릴 수 있는 인원으로 받고 있습니다.' },
      { q: '수업은 얼마나 걸리나요?', a: '과정마다 다릅니다.\n페이지의 과정 안내에서 시간을 확인해 주세요.' },
      { q: '들어 보고 결정할 수 있나요?', a: '먼저 들어 보시고 정하실 수 있습니다.\n문의 주시면 가능한 날짜를 함께 확인해 드립니다.' }
    ],
    '전문직·상담': [
      { q: '첫 상담은 유료인가요?', a: '상담 비용은 사건과 범위에 따라 다릅니다.\n문의 주시면 상담 전에 금액을 먼저 알려 드립니다.' },
      { q: '어떤 자료를 준비하면 되나요?', a: '지금까지 오간 문자·계약서·사진이 있으면 가져오시면 됩니다.\n없어도 상담은 가능합니다.' },
      { q: '상담 내용은 비밀이 지켜지나요?', a: '상담 내용은 외부에 알리지 않습니다.\n진행 중에도 공유 범위를 먼저 정하고 움직입니다.' }
    ],
    '운동·스튜디오': [
      { q: '운동을 처음 해 보는데 괜찮을까요?', a: '괜찮습니다.\n기초 동작부터, 무리하지 않는 선에서 시작합니다.' },
      { q: '한 타임에 몇 명인가요?', a: '소수 정예로 받고 있습니다.\n정확한 인원은 문의 주시면 알려 드립니다.' },
      { q: '준비물이 있나요?', a: '편한 옷과 물만 챙겨 오시면 됩니다.\n나머지는 스튜디오에 있습니다.' }
    ],
    '영상·숏폼 제작': [
      { q: '영상만, 페이지만 따로도 되나요?', a: '됩니다.\n다만 둘을 같이 맡기실 때 첫 문장을 맞출 수 있어 문의까지 이어집니다.' },
      { q: '촬영을 못 하는데 괜찮나요?', a: '괜찮습니다.\n휴대폰으로 찍은 사진과 짧은 영상이면 충분합니다.' },
      { q: '원본과 계정은 누구 것인가요?', a: '대표님 것입니다.\n원본과 계정을 처음부터 대표님 명의로 열고 목록에 적어 드립니다.' }
    ],
    '펜션·숙소': [
      { q: '체크인·체크아웃은 몇 시인가요?', a: '객실마다 다릅니다.\n예약하실 때 정확한 시간을 함께 알려 드립니다.' },
      { q: '반려동물과 함께 가도 되나요?', a: '객실에 따라 다릅니다.\n예약 전에 꼭 말씀해 주세요.' },
      { q: '조리 시설이 있나요?', a: '객실 구성에 따라 다릅니다.\n페이지의 객실 안내를 확인해 주세요.' }
    ],
    '꽃집·플라워': [
      { q: '당일 주문도 되나요?', a: '되는 날이 더 많지만, 오전에 주문하실수록 여유가 있습니다.\n급하시면 전화로 먼저 확인해 주세요.' },
      { q: '예산만 말해도 되나요?', a: '됩니다.\n금액과 분위기만 알려 주시면 그 안에서 가장 나은 구성으로 짜 드립니다.' },
      { q: '보내기 전에 확인할 수 있나요?', a: '사진으로 먼저 보여 드립니다.\n그때 바꾸실 부분을 말씀해 주세요.' }
    ],
    '인테리어·시공': [
      { q: '견적은 무료인가요?', a: '현장을 보고 드리는 견적은 무료입니다.\n범위가 크면 실측 일정을 먼저 잡습니다.' },
      { q: '공사 기간은 얼마나 걸리나요?', a: '범위에 따라 다릅니다.\n견적서에 날짜를 함께 적어 드립니다.' },
      { q: '추가금이 생기면 어떻게 되나요?', a: '처음 견적에서 금액이 바뀌지 않는 것을 기준으로 합니다.\n꼭 필요한 추가가 있으면 진행 전에 먼저 말씀드립니다.' }
    ],
    '자동차·정비': [
      { q: '작업 시간은 얼마나 걸리나요?', a: '작업마다 다릅니다.\n차를 맡기실 때 예상 시간을 먼저 알려 드립니다.' },
      { q: '교체 전에 확인할 수 있나요?', a: '들어낸 부품을 보여 드리고 진행합니다.\n왜 필요한지도 함께 설명합니다.' },
      { q: '순정과 호환 중에 고를 수 있나요?', a: '둘 다 견적 내어 드립니다.\n가격과 기간을 보고 고르시면 됩니다.' }
    ],
    '자동차·중고차': [
      { q: '사진에 있는 차 그대로인가요?', a: '전면·측면·계기판·엔진룸을 찍은 그대로 올립니다.\n다른 부분이 있으면 미리 말씀드립니다.' },
      { q: '시승이 가능한가요?', a: '가능합니다.\n일정을 알려 주시면 시간을 잡아 드립니다.' },
      { q: '서류는 누가 처리하나요?', a: '이전·말소 서류를 한 창구에서 처리합니다.\n필요한 서류를 미리 알려 드립니다.' }
    ],
    '자동차·수출': [
      { q: '어떤 차가 수출에 유리한가요?', a: '연식·배기량·상태에 따라 다릅니다.\n차량 정보를 주시면 수출 가능 여부부터 확인해 드립니다.' },
      { q: '일정은 얼마나 걸리나요?', a: '서류와 배 일정에 따라 다릅니다.\n단계별로 어디까지 됐는지 알려 드립니다.' },
      { q: '서류는 어디까지 해 주나요?', a: '말소·수출신고·통관까지 한 창구에서 처리합니다.' }
    ],
    '청소·이사·생활': [
      { q: '견적은 어떻게 받나요?', a: '집 상태를 보고 정확한 금액을 먼저 드립니다.\n사진 몇 장만 보내 주셔도 대략을 알려 드립니다.' },
      { q: '빠진 곳이 있으면요?', a: '다시 가서 해 드립니다.\n끝난 뒤 바로 말씀해 주세요.' },
      { q: '사용할 물품은 있나요?', a: '필요한 물품은 저희가 챙겨 갑니다.\n집에 있는 것을 쓰셔도 됩니다.' }
    ],
    '반려동물': [
      { q: '아이가 낯을 가리는데 괜찮을까요?', a: '한 마리씩 봅니다.\n아이가 싫어하면 중간에 멈추고 상태를 알려 드립니다.' },
      { q: '관리 중 사진을 받을 수 있나요?', a: '됩니다.\n관리 중 모습을 사진으로 보내 드립니다.' },
      { q: '예방접종은 꼭 해야 하나요?', a: '아이와 다른 아이를 위해 접종 기록을 확인합니다.\n맡기실 때 한 번 보여 주세요.' }
    ],
    '사진관·웨딩': [
      { q: '원본도 받을 수 있나요?', a: '촬영 원본을 모두 드립니다.\n보정본과 함께 전달해 드립니다.' },
      { q: '보정은 어디까지 되나요?', a: '얼굴은 그대로, 빛과 톤만 정리합니다.\n원하시는 부분을 미리 말씀해 주세요.' },
      { q: '촬영은 얼마나 걸리나요?', a: '상품마다 다릅니다.\n예약하실 때 걸리는 시간까지 함께 알려 드립니다.' }
    ],
    '여행·체험': [
      { q: '비 오면 어떻게 되나요?', a: '날씨가 안 좋으면 미리 연락 드립니다.\n일정 변경이나 환불로 안내해 드립니다.' },
      { q: '현장에서 결제할 수 있나요?', a: '가능한 경우가 많습니다.\n예약하실 때 결제 방식을 함께 확인해 주세요.' },
      { q: '인원 제한이 있나요?', a: '한 번에 적은 인원만 모십니다.\n정확한 인원은 페이지의 프로그램 안내를 봐 주세요.' }
    ]
  };

  var FAQ_FALLBACK = [
    { q: '처음인데 어떻게 시작하면 되나요?', a: '아래 문의 버튼으로 연락 주시면 순서대로 안내해 드립니다.\n궁금한 점을 한 번에 적어 보내 주셔도 좋습니다.' },
    { q: '운영 시간은 어디에 있나요?', a: '페이지 아래 오시는 길에 적어 두었습니다.\n휴무일은 방문 전에 한 번 확인해 주세요.' },
    { q: '어떤 자료를 준비하면 되나요?', a: '지금 쓰는 사진과 소개 문구가 있으면 충분합니다.\n없으면 상담에서 함께 정리합니다.' }
  ];

  function S(v) { return v == null ? '' : String(v); }

  /* ── 이모지 걷어내기 (2026-12-11) ──────────────────────────────
     시안이 번잡스럽다는 피드백에 따라 랜딩에 찍히는 글에서는 이모지를
     전부 뺍니다. 시안 데이터뿐 아니라 브리프에서 자동으로 만들어진 글이나
     저장된 페이지에 이모지가 섞여 들어와도 화면에는 나오지 않게
     esc() 한 곳에서 막습니다.
     →, ←, ↔, ✓, ×, · 같은 타이포그래피 기호는 이모지가 아니므로 그대로 둡니다. */
  var KEEP_SIGNS = '[\\u2190-\\u2199\\u21A9\\u21AA\\u2713\\u2714\\u00D7\\u00B7\\u2022]';
  /* 숫자·#·* 에 붙는 키캡 모양도 통째로 뺍니다(숫자만 남기지 않음) */
  var KEYCAP_RE = /[0-9#*]\uFE0F?\u20E3/g;
  var EMOJI_RUN_RE = (function () {
    try {
      return new RegExp('(?!' + KEEP_SIGNS + ')(?:[\\p{Extended_Pictographic}\\p{Emoji_Presentation}\\u{1F3FB}-\\u{1F3FF}\\uFE0F\\u20E3])+', 'gu');
    } catch (e) {
      /* \p{…} 를 모르는 예전 브라우저용 대체식 */
      return new RegExp('(?!' + KEEP_SIGNS + ')[\\u{1F000}-\\u{1FAFF}\\u{1F1E6}-\\u{1F1FF}\\u{1F3FB}-\\u{1F3FF}\\u{2300}-\\u{23FF}\\u{2600}-\\u{27BF}\\u{2B00}-\\u{2BFF}\\uFE0F\\u20E3]+', 'gu');
    }
  })();

  function stripEmoji(v) {
    var t = S(v);
    if (!t) return t;
    var out = t.replace(KEYCAP_RE, '').replace(EMOJI_RUN_RE, function (m, off, str) {
      var before = str.charAt(off - 1);
      var after = str.charAt(off + m.length);
      /* 낱말 사이에 끼어 있던 이모지는 빈틈 없이 붙지 않도록 한 칸으로 */
      if (before && after && !/\s/.test(before) && !/\s/.test(after)) return ' ';
      return '';
    });
    if (out === t) return t;
    /* 이모지를 뺀 자리에 남은 앞뒤 공백·겹친 공백 정리 */
    return out.replace(/[ \t]{2,}/g, ' ')
      .replace(/(^|\n)[ \t]+/g, '$1')
      .replace(/[ \t]+(\n|$)/g, '$1');
  }

  function esc(v) {
    return stripEmoji(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function nl2br(v) { return esc(v).replace(/\n/g, '<br>'); }
  function A(v) { return Array.isArray(v) ? v.filter(function (x) { return x != null && x !== ''; }) : []; }
  function O(v) { return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {}; }

  /* 받침에 따라 '이/가', 한글이 아니면 '의' */
  function particleGa(word) {
    var w = S(word).replace(/\s+$/, '');
    var ch = w.charAt(w.length - 1);
    var code = ch.charCodeAt(0);
    if (code < 0xac00 || code > 0xd7a3) return '의';
    return ((code - 0xac00) % 28) ? '이' : '가';
  }

  /* href 정리: 전화번호면 tel:, @로 시작하면 인스타, 도메인만 있으면 https:// */
  function href(raw, kind) {
    var v = S(raw).trim();
    if (!v) return '';
    if (kind === 'phone' || /^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(v.replace(/\s/g, ''))) {
      return 'tel:' + v.replace(/[^\d+]/g, '');
    }
    if (kind === 'kakao' && v.indexOf('http') !== 0) {
      return 'https://pf.kakao.com/_' + v.replace(/^@/, '');
    }
    if (v.indexOf('http') === 0) return v;
    if (v.indexOf('@') === 0) return 'https://instagram.com/' + v.slice(1);
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(v)) return 'https://' + v;
    return v;
  }

  function icon(name) {
    var p = {
      arrow: '<path d="M5 12h13M13 6.5 18.6 12 13 17.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
      pin: '<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/>',
      clock: '<circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.6V12l3 1.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
      phone: '<path d="M7.2 4.5c.7 0 1.3.4 1.5 1.1l.8 2.3c.2.6 0 1.2-.5 1.6l-1 .8a10.4 10.4 0 0 0 5.7 5.7l.8-1c.4-.5 1-.7 1.6-.5l2.3.8c.7.2 1.1.8 1.1 1.5v2.2c0 1-.9 1.8-1.9 1.6C10.9 19.5 4.5 13.1 3.5 6.4 3.3 5.4 4.1 4.5 5.1 4.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
      talk: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.9 8.9 0 0 1-3.9-.9L3 21l1.9-4.7a8.3 8.3 0 0 1-.9-3.8 8.4 8.4 0 0 1 8.4-8.4 8.4 8.4 0 0 1 8.6 7.4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
      top: '<path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
    }[name] || '';
    return '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + p + '</svg>';
  }

  /* promise 는 문자열 하나로도, {line, note} 로도 받습니다. */
  function promiseOf(raw) {
    if (typeof raw === 'string') return { line: S(raw).trim(), note: '' };
    var o = O(raw);
    return { line: S(o.line || o.text || o.title).trim(), note: S(o.note).trim() };
  }

  /* 이용 전후 비교(BEFORE / AFTER) 슬라이더 스위치 — 기본값은 켜짐입니다.
     page_data 에 값이 없으면 켜진 것으로 봅니다(기존 19개 시안·예전에 만든 페이지가 그대로 보이도록).
     손으로 만든 page_data 까지 헷갈리지 않게 off 표기를 몇 가지 함께 받습니다. */
  function compareShowOf(d) {
    d = O(d);
    var raw = d.compare_show;
    if (raw === undefined) raw = d.show_compare;
    if (raw === undefined && d.compare_off !== undefined) raw = !d.compare_off;
    if (raw === false || raw === 0 || raw === '0' || raw === 'false' || raw === 'off' || raw === 'no' || raw === 'n') return false;
    if (d.compare === false || d.compare === 0 || d.compare === 'off' || d.compare === 'false') return false;
    return true;
  }

  function listOf(v) {
    return A(v).map(function (it) {
      if (typeof it === 'string') return { t: S(it).trim(), on: true };
      it = O(it);
      return { t: S(it.t || it.text || it.name).trim(), on: it.on !== false };
    }).filter(function (it) { return it.t; }).slice(0, 6);
  }

  function normalize(raw) {
    var d = O(raw);
    var name = S(d.name).trim() || '우리 가게';
    var out = {
      version: 1,
      name: name,
      eyebrow: S(d.eyebrow || d.category).trim(),
      /* 업종 이름 — 있어도 되고 없어도 됩니다. 있으면 고객 속마음 카피가
         정확해지고, 없으면 이름·소개줄·테마로 추정합니다(industryOf). */
      industry: S(d.industry || d.category).trim(),
      tagline: S(d.tagline).trim(),
      theme: themeOf(d.theme),
      /* 사진 배치 변형 — collage / metrics_grid / zigzag (없으면 테마 기본) */
      layout: isVariant(S(d.layout).trim()) ? S(d.layout).trim() : '',
      /* 페이지가 직접 가진 추가 컷 (콜라주·갤러리용) */
      photos: A(d.photos).map(function (u) { return S(u).trim(); }).filter(Boolean).slice(0, 6),
      /* 영업형 시안 플래그 — sales.html 톤(웜 아이보리 명조 + 딥 블랙 카드) */
      sales: !!(d.sales || d.salesTheme),
      hero_image: S(d.hero_image).trim(),
      example_photo: S(d.example_photo).trim(),
      trust_image: S(d.trust_image).trim(),
      trust_caption: S(d.trust_caption).trim(),
      story: { title: S(O(d.story).title).trim() || '우리 이야기', body: S(O(d.story).body).trim() },

      features: A(d.features).map(function (f) {
        f = O(f);
        return { t: S(f.t || f.title).trim(), d: S(f.d || f.text).trim() };
      }).filter(function (f) { return f.t || f.d; }).slice(0, 4),

      menu: A(d.menu).map(function (m) {
        m = O(m);
        return {
          name: S(m.name || m.item).trim(),
          price: S(m.price).trim(),
          note: S(m.note).trim(),
          meta: S(m.meta || m.condition || m.spec).trim(),
          desc: S(m.desc || m.description).trim(),
          image: S(m.image).trim(),
          pick: !!m.pick,
          list: listOf(m.list || m.items || m.specs)
        };
      }).filter(function (m) { return m.name || m.price; }).slice(0, 6),

      menu_title: S(d.menu_title).trim() || '대표 메뉴와 가격',
      menu_note: S(d.menu_note).trim(),
      price_note: S(d.price_note).trim(),

      promise: promiseOf(d.promise),
      /* 약속 3단계 — 01 확인 → 02 맞춤 → 03 마무리 */
      promise_title: S(d.promise_title).trim() || '이렇게 진행합니다',
      promise_note: S(d.promise_note).trim(),
      promise_steps: A(d.promise_steps).map(function (x) {
        x = O(x);
        return { t: S(x.t || x.title || x.name).trim(), d: S(x.d || x.text || x.desc).trim() };
      }).filter(function (x) { return x.t || x.d; }).slice(0, 4),
      options_title: S(d.options_title).trim() || '어디까지 해 드리는지',
      options_note: S(d.options_note).trim(),
      options: A(d.options).map(function (o) {
        o = O(o);
        return {
          name: S(o.name || o.title).trim(),
          desc: S(o.desc || o.text).trim(),
          price: S(o.price).trim(),
          pick: !!o.pick,
          list: listOf(o.list || o.items),
          image: S(o.image).trim(),
          note: S(o.note).trim(),
          href: S(o.href || o.cta).trim(),
          rows: A(o.rows || o.spec).map(function (r) {
            r = O(r);
            return { k: S(r.k || r.label || r.name).trim(), v: S(r.v || r.value || r.text).trim() };
          }).filter(function (r) { return r.k || r.v; }).slice(0, 8)
        };
      }).filter(function (o) { return o.name || o.list.length; }).slice(0, 4),

      timeline_title: S(d.timeline_title).trim() || '이렇게 진행돼요',
      timeline_note: S(d.timeline_note).trim(),
      timeline: A(d.timeline).map(function (t) {
        t = O(t);
        return {
          d: S(t.d || t.when || t.time).trim(),
          t: S(t.t || t.title).trim(),
          d2: S(t.desc || t.text || t.note).trim(),
          w: S(t.who || t.owner || t.w || t.staff).trim()
        };
      }).filter(function (t) { return t.d || t.t; }).slice(0, 8),
      timeline_image: S(d.timeline_image).trim(),
      timeline_caption: S(d.timeline_caption).trim(),

      tabs_title: S(d.tabs_title).trim(),
      tabs_note: S(d.tabs_note).trim(),
      tabs_cta: S(d.tabs_cta).trim(),
      tabs: A(d.tabs).map(function (t) {
        t = O(t);
        return {
          name: S(t.name || t.title || t.label).trim(),
          sub: S(t.sub || t.desc).trim(),
          image: S(t.image).trim(),
          note: S(t.note).trim(),
          pick: !!t.pick,
          href: S(t.href || t.cta).trim(),
          rows: A(t.rows || t.spec).map(function (r) {
            r = O(r);
            return { k: S(r.k || r.label || r.name).trim(), v: S(r.v || r.value || r.text).trim() };
          }).filter(function (r) { return r.k || r.v; }).slice(0, 8)
        };
      }).filter(function (t) { return t.name; }).slice(0, 5),

      faq_title: S(d.faq_title).trim() || '자주 묻는 질문',
      faq: A(d.faq).map(function (q) {
        q = O(q);
        return { q: S(q.q || q.question || q.title).trim(), a: S(q.a || q.answer || q.d).trim() };
      }).filter(function (q) { return q.q; }).slice(0, 7),

      /* 걱정 → 해법 3가지 (탭) */
      problems_title: S(d.problems_title).trim() || '맡기기 전에 걱정되는 것',
      problems_note: S(d.problems_note).trim(),
      problems: A(d.problems).map(function (x) {
        x = O(x);
        return {
          tab: S(x.tab || x.name).trim(),
          q: S(x.q || x.title).trim(),
          body: S(x.body || x.desc).trim(),
          fix: S(x.fix || x.solution).trim(),
          steps: A(x.steps).map(function (st) {
            st = O(st);
            return { t: S(st.t || st.title).trim(), d: S(st.d || st.text).trim() };
          }).filter(function (st) { return st.t || st.d; }).slice(0, 3),
          note: S(x.note).trim(),
          ask: S(x.ask || x.question).trim(),
          answer: S(x.answer || x.a).trim()
        };
      }).filter(function (x) { return x.q || x.fix; }).slice(0, 4),

      /* 이용 전후 비교 슬라이더를 이 페이지에 그릴지 — 기본 켜짐(고치기·위자드 스위치가 여기를 바꿉니다) */
      compare_show: compareShowOf(d),

      /* 요청 → 반영 전 / 반영 후 비교 */
      compare: (function () {
        var c = O(d.compare);
        function side(s) {
          s = O(s);
          return {
            label: S(s.label).trim(),
            tag: S(s.tag || s.meta).trim(),
            head: S(s.head || s.title).trim(),
            sub: S(s.sub || s.desc || s.body).trim(),
            lines: A(s.lines).map(function (l) { return S(l).trim(); }).filter(Boolean).slice(0, 4)
          };
        }
        return {
          title: S(c.title).trim(),
          note: S(c.note).trim(),
          ask: S(c.ask || c.request).trim(),
          reply: S(c.reply || c.answer).trim(),
          ask_label: S(c.ask_label || c.request_label || c.from).trim(),
          reply_label: S(c.reply_label || c.answer_label || c.who).trim(),
          before: side(c.before),
          after: side(c.after)
        };
      })(),

      /* 딥 블랙 납품·보증 요약 카드 */
      deliver: (function () {
        var v = O(d.deliver);
        return {
          kicker: S(v.kicker || v.label).trim() || 'Delivery',
          badge: S(v.badge || v.tag).trim(),
          title: S(v.title || v.head).trim(),
          note: S(v.note).trim(),
          items: A(v.items || v.list).map(function (it) {
            it = O(it);
            return { b: S(it.b || it.k || it.label || it.name).trim(), d: S(it.d || it.v || it.text).trim() };
          }).filter(function (it) { return it.b || it.d; }).slice(0, 5)
        };
      })(),

      announce: (function () {
        var a = O(d.announce);
        return { text: S(a.text || (typeof d.announce === 'string' ? d.announce : '')).trim(), note: S(a.note).trim() };
      })(),

      process_title: S(O(d.process).title).trim() || S(d.process_title).trim() || '진행 절차',
      process_note: S(O(d.process).note).trim() || S(d.process_note).trim(),
      process_steps: A(d.process_steps || O(d.process).steps).map(function (st) {
        st = O(st);
        return { t: S(st.t || st.title).trim(), d: S(st.d || st.text).trim(), image: S(st.image).trim() };
      }).filter(function (st) { return st.t || st.d || st.image; }).slice(0, 6),

      car_cases: A(d.car_cases).map(function (c) {
        c = O(c);
        var src = O(c.shots);
        var shots = {};
        CAR_SLOTS.forEach(function (slot) { shots[slot.k] = S(src[slot.k]).trim(); });
        if (Array.isArray(c.shots)) {
          c.shots.forEach(function (u, i) { if (CAR_SLOTS[i] && S(u).trim()) shots[CAR_SLOTS[i].k] = S(u).trim(); });
        }
        return { title: S(c.title).trim(), price: S(c.price).trim(), note: S(c.note).trim(), shots: shots };
      }).filter(function (c) {
        return c.title || c.price || CAR_SLOTS.some(function (slot) { return c.shots[slot.k]; });
      }).slice(0, 3),

      quote: { text: S(O(d.quote).text).trim(), from: S(O(d.quote).from).trim() },
      stats: A(d.stats).map(function (s) {
        s = O(s);
        return { v: S(s.v || s.value).trim(), k: S(s.k || s.label).trim() };
      }).filter(function (s) { return s.v || s.k; }).slice(0, 4),

      palette: A(d.palette).map(function (c) {
        if (typeof c === 'string') return { c: S(c).trim(), n: '' };
        c = O(c);
        return { c: S(c.c || c.color).trim(), n: S(c.n || c.name).trim() };
      }).filter(function (c) { return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c.c); }).slice(0, 8),

      badges: A(d.badges).map(function (b) { return S(b && typeof b === 'object' ? (b.n || b.label) : b).trim(); }).filter(Boolean).slice(0, 4),

      cta: {
        label: S(O(d.cta).label).trim() || '문의하기',
        href: S(O(d.cta).href).trim(),
        kind: S(O(d.cta).kind).trim()
      },
      place: {
        address: S(O(d.place).address).trim(),
        hours: S(O(d.place).hours).trim(),
        note: S(O(d.place).note).trim(),
        online_only: !!O(d.place).online_only
      },
      contact: { phone: S(O(d.contact).phone).trim(), detail: S(O(d.contact).detail).trim() }
    };
    return out;
  }

  /* ── 스타일 ─────────────────────────────────────────────── */
  /* ══════════════════════════════════════════════════════════════
     스크롤텔링 레이어 (2026-12-09)
     ─ keunteul.studio 화면 녹화를 참고해 다섯 가지만 더합니다.
       ① 섹션 넘버링        01 · STORY
       ② 스크롤 연동 리빌   화면에 들어올 때 한 번, 카드는 순서대로
       ③ 카드 스태킹        약속·가격 카드가 위에서 차곡차곡 / 절차는 타임라인
       ④ 진행 바 · 미니 헤더 스크롤하면 얇은 바 + 한 줄 고정 헤더
       ⑤ 콜아웃 배지 · 명암  사진 위 한 줄 배지, 약속 섹션은 딥 밴드
     기존 테마·레이아웃(업종별 색·글꼴·구성) 규칙은 건드리지 않습니다. */
  var SCT_CSS = [
    /* ① 섹션 넘버링 — 키커가 있는 섹션에만 01, 02 … */
    '.lp .lp-wrap{counter-reset:lpsec}',
    '.lp .lp-kicker{counter-increment:lpsec}',
    '.lp .lp-kicker::before{content:counter(lpsec,decimal-leading-zero) "·";font-family:var(--f-accent);',
    '  font-size:10.8px;font-weight:700;letter-spacing:.02em;color:var(--accent);opacity:.92;',
    '  margin-right:-8px;font-variant-numeric:tabular-nums}',
    '.lp.lp--still .lp-kicker::before,.lp .lp-close__kick::before{content:none}',

    /* ④-1 상단 진행 바 — 스크롤한 만큼 채워집니다 */
    '.lp-prog{position:fixed;left:0;right:0;top:0;height:3px;z-index:95;pointer-events:none}',
    '.lp-prog i{display:block;height:100%;width:100%;background:var(--accent);transform:scaleX(0);',
    '  transform-origin:0 50%;transition:transform .1s linear}',

    /* ④-2 미니 고정 헤더 — 히어로를 지나면 한 줄로 내려옵니다 */
    '.lp-top{position:fixed;left:0;right:0;top:0;z-index:80;padding-top:3px;background:var(--bg);',
    '  border-bottom:1px solid transparent;transform:translateY(-104%);',
    '  transition:transform .42s cubic-bezier(.22,.61,.36,1),border-color .2s,box-shadow .2s}',
    '@supports (background:color-mix(in srgb,red 50%,transparent)){.lp-top{background:color-mix(in srgb,var(--bg) 97%,transparent);',
    '  -webkit-backdrop-filter:blur(18px) saturate(1.25);backdrop-filter:blur(18px) saturate(1.25)}}',
    '.lp-top.is-on{transform:translateY(0);border-bottom-color:var(--line);box-shadow:0 10px 26px rgba(20,16,12,.06)}',
    '.lp-top__in{max-width:var(--maxw);margin:0 auto;padding:0 var(--pad-x);min-height:52px;display:flex;',
    '  align-items:center;justify-content:space-between;gap:12px}',
    '.lp-top__brand{min-width:0;font-family:var(--f-accent);font-size:13.4px;font-weight:600;letter-spacing:.12em;',
    '  color:var(--ink);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.lp-top__right{display:flex;align-items:center;gap:8px;flex:0 0 auto}',
    '.lp-top__tel{width:34px;height:34px;border-radius:999px;border:1px solid var(--line);display:grid;place-items:center;color:var(--ink)}',
    '.lp-top__tel svg{width:15px;height:15px;display:block}',
    '.lp-top__cta{display:inline-flex;align-items:center;gap:6px;padding:9px 15px;border-radius:999px;background:var(--accent);',
    '  color:var(--accent-ink);font-size:12.2px;font-weight:750;letter-spacing:-.01em;white-space:nowrap;',
    '  max-width:56vw;overflow:hidden;text-overflow:ellipsis}',
    '.lp-top__cta svg{width:12px;height:12px;display:block}',
    '@media (max-width:420px){.lp-top__brand{font-size:12.2px;letter-spacing:.08em}.lp-top__cta{padding:8px 13px;font-size:11.6px}}',

    /* ② 스크롤 연동 리빌 — html.lpjs 가 붙었을 때만(스크립트 없으면 그대로 보임) */
    '.lpjs .lp [data-rv]{opacity:0;transform:translateY(18px);',
    '  transition:opacity .62s cubic-bezier(.22,.61,.36,1),transform .62s cubic-bezier(.22,.61,.36,1)}',
    '.lpjs .lp [data-rv].is-in{opacity:1;transform:none}',
    '.lpjs .lp .lp-poster,.lpjs .lp .lp-sec,.lpjs .lp .lp-close,.lpjs .lp .lp-statsec,.lpjs .lp .lp-deliver-sec{animation:none!important}',
    '@media (prefers-reduced-motion:reduce){.lpjs .lp [data-rv]{opacity:1!important;transform:none!important;transition:none!important}}',
    '@media print{.lpjs .lp [data-rv]{opacity:1!important;transform:none!important}}',

    /* ③ 카드 스태킹 — 모바일에서 카드 묶음이 위에서 차곡차곡 쌓입니다.
       서비스·메뉴, 약속 3단계, 가격 옵션, 사례, 반영 전/후 카드가 모두 대상입니다.
       카드마다 --lp-i 만큼 top 을 내려, 앞 카드의 윗면(라벨)이 남습니다.
       JS 가 is-stack 을 붙이고 뗍니다(카드 2장 이상 · 모바일). */
    '@media (max-width:759px){',
    '  .lp .is-stack{display:block}',
    '  .lp .is-stack > *{position:-webkit-sticky;position:sticky;',
    '    top:calc(58px + var(--lp-i,0) * var(--lp-step,14px));z-index:calc(var(--lp-i,0) + 2);',
    '    margin:0 0 14px;background:var(--card,#fff);',
    '    box-shadow:0 -12px 26px -16px rgba(20,16,12,.42),0 18px 40px rgba(20,16,12,.10)}',
    '  .lp .is-stack > *:last-child{margin-bottom:0}',
    '  .lp .is-stack > * .lp-svc__spec li:last-child{border-bottom:0}',
    /* 화면보다 긴 카드는 붙이지 않습니다 — 붙이면 아래쪽이 가려 읽지 못합니다 */
    '  .lp .is-stack > .lp-nostack{position:relative;top:auto}',
    /* 서비스 · 메뉴 카드 (사진 + 이름 + 가격 + 설명) */
    '  .lp .lp-svc__list.is-stack{--lp-step:42px}',
    '  .lp .lp-svc__list.is-stack > .lp-svc__item{display:block;overflow:hidden;padding:0 0 18px;',
    '    border:1px solid var(--line);border-radius:min(18px,max(10px,var(--radius)))}',
    '  .lp .lp-svc__list.is-stack > .lp-svc__item .lp-svc__media{aspect-ratio:16/10;border-radius:0}',
    '  .lp .lp-svc__list.is-stack > .lp-svc__item .lp-svc__body{padding:16px 16px 0}',
    /* 지그재그 스텝 카드 — 쌓일 때는 사진 위 카드 겹침을 펴고 한 장으로 */
    '  .lp .lp-zzrows.is-stack{--lp-step:42px}',
    '  .lp .lp-zzrows.is-stack > .lp-zzrow{display:block;overflow:hidden;padding:0 0 18px;',
    '    border:1px solid var(--line);border-radius:min(18px,max(10px,var(--radius)))}',
    '  .lp .lp-zzrows.is-stack > .lp-zzrow .lp-zzrow__media{aspect-ratio:16/10}',
    '  .lp .lp-zzrows.is-stack > .lp-zzrow .lp-zzrow__body{margin:0;border:0;background:transparent;',
    '    box-shadow:none;padding:16px 16px 0}',
    /* 사례 카드 */
    '  .lp .lp-cases.is-stack{--lp-step:44px}',
    '  .lp .lp-cases.is-stack > .lp-case{margin:0 0 12px;border-radius:min(18px,max(10px,var(--radius)))}',
    /* 반영 전 / 후 비교 카드 */
    '  .lp .lp-cmp__pair.is-stack{--lp-step:46px}',
    '  .lp .lp-cmp__pair.is-stack > .lp-cmp__card{border-radius:min(18px,max(10px,var(--radius)))}',
    /* 약속 3단계 — 세 장이면 길이와 상관없이 쌓입니다 */
    '  .lp .lp-ps.is-stack{--lp-step:68px}',
    '  .lp .lp-ps.is-stack > .lp-ps__card{border-radius:14px}',
    /* 가격 옵션 */
    '  .lp .lp-opts.is-stack{--lp-step:70px}',
    '}',
    /* ③-3 진행 절차 — 세로 연결선 + 동그란 번호(01 → 02 → 03) */
    '.lp .lp-steps{position:relative}',
    '.lp .lp-steps::before{content:"";position:absolute;left:14.5px;top:34px;bottom:34px;width:1px;',
    '  background:linear-gradient(180deg,transparent,var(--line) 6%,var(--line) 94%,transparent)}',
    '.lp .lp-step{grid-template-columns:30px 1fr;gap:16px;padding:18px 0;border-bottom:0}',
    '.lp .lp-step__no{display:grid;place-items:center;width:29px;height:29px;padding:0;border-radius:999px;',
    '  border:1px solid var(--line);background:var(--bg);color:var(--accent);font-size:10px;font-weight:700;',
    '  letter-spacing:.02em;position:relative;z-index:1;box-shadow:0 0 0 4px var(--bg)}',
    '.lp .lp-step__t{font-size:15.8px;font-weight:750}',

    /* ⑤-1 사진 위 플로팅 콜아웃 배지 */
    '.lp .lp-callout{position:absolute;left:12px;top:12px;z-index:2;display:inline-flex;align-items:center;gap:7px;',
    '  max-width:calc(100% - 24px);padding:7px 12px;border-radius:999px;background:rgba(20,16,12,.46);',
    '  color:rgba(255,255,255,.96);font-size:11px;font-weight:650;letter-spacing:-.01em;line-height:1.25;',
    '  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;',
    '  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 8px 20px rgba(0,0,0,.16)}',
    '.lp .lp-callout::before{content:"";width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.88);flex:0 0 auto}',

    /* ⑤-2 명암 리듬 — 숫자 약속은 딥 밴드로 한 번 끊어 줍니다 */
    '.lp .lp-promise{margin:0 calc(50% - 50vw);padding:clamp(42px,6.2vw,78px) var(--pad-x);',
    '  background:var(--ink);border-top:0;position:relative;overflow:hidden}',
    '.lp .lp-promise::after{content:"";position:absolute;right:-16%;bottom:-70%;width:min(420px,80vw);',
    '  height:min(420px,80vw);border-radius:50%;pointer-events:none;',
    '  background:radial-gradient(circle,rgba(182,130,94,.30) 0%,rgba(182,130,94,0) 68%)}',
    '.lp .lp-promise__line{color:var(--bg);position:relative;z-index:1}',
    '.lp .lp-promise__note{color:var(--bg);opacity:.62;position:relative;z-index:1}',
    '.lp .lp-promise em,.lp .lp-promise b{color:var(--gold,var(--accent))}'
  ].join('\n');

  /* ── 스크롤텔링 2차 (2026-12-11) ────────────────────────────
     sales.html(b0d9eda)에서 만든 세 가지를 전 업종 시안에 얹습니다.
       ⓐ 히어로 키워드 하이라이트 + 말풍선 꼬리 콜아웃 2개
       ⓑ 손·마우스 좌우 드래그 BEFORE / AFTER 비교 슬라이더
       ⓒ 강조 밴드의 고객 속마음 체크 → 01·02·03 순차 점등 → CTA 점등
     색은 전부 테마 토큰(--bg/--ink/--accent/--line/--soft)만 씁니다.
     그래서 밝은 테마와 어두운 테마 모두에서 대비가 뒤집히지 않습니다. */
  var SCT2_CSS = [
    /* ⓐ-1 히어로 키워드 하이라이트 — 줄이 바뀌어도 표시가 이어집니다.
       형광펜처럼 글자 아래쪽에만 색이 얹힙니다(테마마다 --hl 색을 따로). */
    '.lp{--hl:rgba(34,72,60,.17)}',
    '.lp[data-theme="rose"]{--hl:rgba(142,39,64,.14)}',
    '.lp[data-theme="clean"]{--hl:rgba(19,41,75,.11)}',
    '.lp[data-theme="dark"]{--hl:rgba(255,90,31,.24)}',
    '.lp[data-theme="cafe"]{--hl:rgba(107,66,38,.16)}',
    '.lp[data-theme="interior"]{--hl:rgba(46,51,47,.13)}',
    '.lp[data-theme="clinic"]{--hl:rgba(47,107,87,.16)}',
    '.lp[data-theme="lawyer"]{--hl:rgba(201,164,76,.26)}',
    '.lp[data-theme="exportcar"]{--hl:rgba(76,155,255,.24)}',
    '.lp[data-theme="flower"]{--hl:rgba(178,92,81,.16)}',
    '.lp[data-theme="stay"]{--hl:rgba(124,101,71,.18)}',
    '.lp[data-theme="academy"]{--hl:rgba(91,75,224,.15)}',
    '.lp[data-theme="atelier"]{--hl:rgba(168,134,92,.22)}',
    '.lp[data-theme="noir"]{--hl:rgba(232,220,192,.2)}',
    '.lp[data-theme="sage"]{--hl:rgba(42,59,50,.16)}',
    '.lp .lp-hl{background-image:linear-gradient(to top,var(--hl) 0,var(--hl) .5em,transparent .5em);',
    '  padding:0 .03em;-webkit-box-decoration-break:clone;box-decoration-break:clone}',

    /* ⓐ-2 말풍선 꼬리 콜아웃 — 히어로 제목 아래에서 위를 가리킵니다 */
    '.lp .lp-annos{display:flex;flex-wrap:wrap;gap:7px;margin-top:15px;position:relative;z-index:2}',
    '.lp .lp-anno{position:relative;display:inline-flex;align-items:center;max-width:100%;padding:6px 11px;',
    '  border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);',
    '  font-family:var(--f-body);font-size:11.4px;font-weight:750;letter-spacing:-.015em;line-height:1.25;',
    '  box-shadow:0 8px 18px rgba(20,16,12,.07)}',
    '.lp .lp-anno::before{content:"";position:absolute;top:-5px;left:14px;width:8px;height:8px;',
    '  background:var(--card);border-left:1px solid var(--line);border-top:1px solid var(--line);',
    '  transform:rotate(45deg)}',
    '.lp .lp-anno span{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.lp .lp-anno--alt{background:var(--ink);border-color:var(--ink);color:var(--bg)}',
    '.lp .lp-anno--alt::before{background:var(--ink);border-color:var(--ink)}',
    '.lp--review .lp-anno--alt,.lp--firm .lp-anno--alt,.lp--banner .lp-anno--alt,.lp--agency .lp-anno--alt{',
    '  background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}',
    '.lp--review .lp-anno--alt::before,.lp--firm .lp-anno--alt::before,',
    '.lp--banner .lp-anno--alt::before,.lp--agency .lp-anno--alt::before{background:var(--accent);border-color:var(--accent)}',

    /* ⓑ-1 BEFORE / AFTER 드래그 비교 슬라이더 */
    '.lp .lp-ba{margin-top:clamp(18px,2.6vw,26px)}',
    '.lp .lp-ba__stage{--x:50%;position:relative;width:100%;aspect-ratio:5/4;overflow:hidden;',
    '  border:1px solid var(--line);border-radius:clamp(8px,1.4vw,14px);background:var(--soft);',
    '  cursor:ew-resize;touch-action:pan-y;user-select:none;-webkit-user-select:none;',
    '  -webkit-tap-highlight-color:transparent}',
    '@media (min-width:760px){.lp .lp-ba__stage{aspect-ratio:16/9;max-height:520px}}',
    '.lp .lp-ba__layer{position:absolute;inset:0;overflow:hidden}',
    '.lp .lp-ba__layer--before{z-index:1}',
    '.lp .lp-ba__layer--after{z-index:2;clip-path:inset(0 0 0 var(--x))}',
    '.lp .lp-ba__mock{position:absolute;inset:0;display:flex;flex-direction:column;gap:7px;',
    '  padding:clamp(34px,6vw,44px) clamp(13px,3.4vw,22px) clamp(11px,2.4vw,16px);',
    '  background:var(--soft);color:var(--ink)}',
    '.lp .lp-ba__panel{position:absolute;inset:0;background:var(--ink)}',
    /* AFTER 내용은 오른쪽 절반에 — 반반일 때도 양쪽이 다 보입니다 */
    '.lp .lp-ba__card{position:absolute;top:32px;bottom:10px;left:52%;right:10px;display:flex;flex-direction:column;',
    '  justify-content:center;gap:6px;padding:clamp(8px,2vw,20px) clamp(8px,2vw,24px);',
    '  border-left:1px solid var(--accent);color:var(--bg)}',
    '@media (min-width:760px){.lp .lp-ba__card{left:52%;right:34px;top:50%;bottom:auto;',
    '  transform:translateY(-50%);max-height:calc(100% - 52px)}}',
    '.lp .lp-ba__eb{font-family:var(--f-body);font-size:9.4px;font-weight:800;letter-spacing:.14em;',
    '  text-transform:uppercase;color:var(--muted);line-height:1.3}',
    '.lp .lp-ba__h{font-family:var(--f-title);font-size:clamp(13.6px,2.1vw,21px);font-weight:600;',
    '  letter-spacing:-.025em;line-height:1.42;white-space:pre-line;',
    '  display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}',
    '.lp .lp-ba__p{font-size:clamp(10.4px,1.3vw,12.2px);line-height:1.7;color:var(--muted);',
    '  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.lp .lp-ba__card .lp-ba__p{color:var(--bg);opacity:.65}',
    '.lp .lp-ba__dens{display:grid;gap:5px;margin:2px 0}',
    '.lp .lp-ba__dens i{display:block;height:6px;border-radius:3px;background:var(--ink);opacity:.1}',
    '.lp .lp-ba__dens i:nth-child(2){width:88%}',
    '.lp .lp-ba__dens i:nth-child(4){width:95%}',
    '.lp .lp-ba__dens i:nth-child(5){width:58%}',
    '.lp .lp-ba__cta{align-self:flex-start;display:inline-flex;margin-top:2px;padding:7px 15px;border-radius:999px;',
    '  background:var(--accent);color:var(--accent-ink);font-size:11.2px;font-weight:800;letter-spacing:-.01em}',
    '.lp .lp-ba__foot{margin-top:auto;font-size:9.8px;line-height:1.55;color:var(--muted)}',
    '.lp .lp-ba__card .lp-ba__foot{color:var(--bg);opacity:.5}',
    '.lp .lp-ba__card .lp-ba__eb{color:var(--accent)}',
    '.lp .lp-ba__tag{position:absolute;z-index:5;top:10px;max-width:44%;padding:4px 10px;border-radius:999px;',
    '  font-size:9.8px;font-weight:800;letter-spacing:-.01em;line-height:1.3;white-space:nowrap;',
    '  overflow:hidden;text-overflow:ellipsis;pointer-events:none}',
    '.lp .lp-ba__tag--out{left:10px;background:var(--ink);color:var(--bg)}',
    '.lp .lp-ba__tag--in{right:10px;background:var(--accent);color:var(--accent-ink)}',
    '.lp .lp-ba__divider{position:absolute;z-index:4;top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;',
    '  background:var(--accent);box-shadow:0 0 0 1px rgba(255,255,255,.28);pointer-events:none}',
    '.lp .lp-ba__handle{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:44px;height:44px;',
    '  border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--accent-ink);',
    '  border:3px solid var(--bg);cursor:grab;pointer-events:auto;font-family:var(--f-body);',
    '  font-size:13px;font-weight:800;line-height:1;box-shadow:0 10px 22px rgba(20,16,12,.28)}',
    '.lp .lp-ba__stage.is-drag .lp-ba__handle{cursor:grabbing;transform:translate(-50%,-50%) scale(.95)}',
    '.lp .lp-ba__hint{margin-top:11px;display:flex;align-items:flex-start;gap:7px;font-size:11.6px;',
    '  line-height:1.6;color:var(--muted)}',
    '.lp .lp-ba__hint b{color:var(--accent);flex:0 0 auto}',

    /* ⓒ 강조 밴드 — 고객 속마음 체크 → 01·02·03 카드 → CTA 점등 */
    '.lp .lp-mind{--bandfg:var(--bg);margin:0 calc(50% - 50vw);padding:clamp(40px,6vw,82px) var(--pad-x);',
    '  background:var(--ink);color:var(--bandfg);position:relative;overflow:hidden}',
    /* 어두운 테마는 페이지 바탕이 이미 어두우므로, 밴드를 뒤집지 않고
       한 단계 다른 어두운 톤(--soft)으로만 갈라 줍니다 */
    '.lp[data-theme="dark"] .lp-mind,.lp[data-theme="noir"] .lp-mind,.lp[data-theme="exportcar"] .lp-mind{',
    '  --bandfg:var(--ink);background:var(--soft);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}',
    '.lp .lp-mind::after{content:"";position:absolute;right:-16%;top:-34%;width:min(420px,74vw);height:min(420px,74vw);',
    '  border-radius:50%;pointer-events:none;background:radial-gradient(circle,var(--accent) 0%,transparent 68%);opacity:.22}',
    '.lp .lp-mind__in{position:relative;z-index:1;max-width:var(--maxw);margin:0 auto}',
    '.lp .lp-mind .lp-kicker{color:var(--bandfg);opacity:.58}',
    '.lp .lp-mind .lp-kicker::after{background:var(--bandfg);opacity:.16}',
    '.lp .lp-mind .lp-h2{color:var(--bandfg)}',
    '.lp .lp-mind__sub{margin-top:14px;font-size:clamp(13px,1.6vw,14.4px);line-height:1.9;',
    '  color:var(--bandfg);opacity:.6;max-width:34em;text-wrap:pretty}',
    '.lp .lp-mind__checks{margin-top:clamp(20px,3vw,28px);display:grid;gap:8px;max-width:36rem}',
    '.lp .lp-mind__check{display:grid;grid-template-columns:22px 1fr;gap:10px;align-items:center;',
    '  padding:11px 14px;border-radius:12px;border:1px solid var(--line);',
    '  font-size:clamp(12.6px,1.5vw,13.4px);font-weight:600;line-height:1.6;letter-spacing:-.01em}',
    '.lp .lp-mind__check span{min-width:0;overflow-wrap:anywhere}',
    '.lp .lp-mind__tick{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;',
    '  border:1px solid currentColor;opacity:.5;font-size:10.5px;font-weight:800;line-height:1}',
    '.lp .lp-mind--anim .lp-mind__check{opacity:.42;transform:translateY(8px);',
    '  transition:opacity .5s ease,transform .5s ease,border-color .5s ease,background .5s ease,color .5s ease}',
    '.lp .lp-mind__check.is-on{background:var(--hl);border-color:var(--accent);color:var(--bandfg);',
    '  opacity:1;transform:none}',
    '.lp .lp-mind__check.is-on .lp-mind__tick{opacity:1;border-color:var(--accent);color:var(--accent)}',
    '.lp .lp-mind__steps{margin-top:clamp(22px,3.2vw,32px);display:grid;gap:10px}',
    '@media (min-width:760px){.lp .lp-mind__steps{grid-template-columns:repeat(3,1fr);gap:14px}}',
    '.lp .lp-mind__card{padding:clamp(15px,2.1vw,21px);border:1px solid var(--line);border-radius:14px}',
    '.lp .lp-mind--anim .lp-mind__card{opacity:.4;transition:opacity .55s ease,border-color .55s ease,',
    '  background .55s ease,color .55s ease,transform .55s ease,box-shadow .55s ease}',
    '.lp .lp-mind__card.is-on{border-color:var(--accent);background:var(--hl);color:var(--bandfg);',
    '  opacity:1;transform:translateY(-2px);box-shadow:0 18px 38px rgba(0,0,0,.28)}',
    '.lp .lp-mind__no{display:block;font-family:var(--f-accent);font-size:10.6px;font-weight:700;',
    '  letter-spacing:.16em;opacity:.62}',
    '.lp .lp-mind__card.is-on .lp-mind__no{opacity:1;color:var(--accent)}',
    '.lp .lp-mind__t{margin-top:8px;font-family:var(--f-title);font-size:clamp(15.6px,1.9vw,18.6px);',
    '  font-weight:600;letter-spacing:-.025em;line-height:1.45}',
    '.lp .lp-mind__d{margin-top:7px;font-size:12.4px;line-height:1.8;opacity:.72}',
    '.lp .lp-mind__card.is-on .lp-mind__d{opacity:.92}',
    '.lp .lp-mind__cta{margin-top:clamp(22px,3.2vw,32px);display:flex;flex-direction:column;align-items:center;',
    '  justify-content:center;gap:2px;width:100%;max-width:36rem;padding:15px 20px;border-radius:14px;',
    '  border:1px solid var(--line);color:var(--bandfg);text-align:center;',
    '  transition:background .6s ease,color .6s ease,box-shadow .6s ease,border-color .6s ease,opacity .6s ease}',
    '@media (min-width:760px){.lp .lp-mind__cta{margin-left:auto;margin-right:auto}}',
    '.lp .lp-mind--anim .lp-mind__cta{opacity:.55}',
    '.lp .lp-mind__cta b{font-size:14.2px;font-weight:800;letter-spacing:-.02em}',
    '.lp .lp-mind__cta span{font-size:11.6px;font-weight:700;letter-spacing:.01em;opacity:.8}',
    '.lp .lp-mind__cta.is-on{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);',
    '  opacity:1;box-shadow:0 18px 40px rgba(0,0,0,.26)}',
    '.lp .lp-mind__cta.is-on span{opacity:.9}',
    '@media (prefers-reduced-motion:reduce){',
    '  .lp .lp-ba__stage.is-drag .lp-ba__handle{transform:translate(-50%,-50%)}',
    '  .lp .lp-mind__check,.lp .lp-mind__card,.lp .lp-mind__cta{transition:none!important}',
    '  .lp .lp-mind--anim .lp-mind__check,.lp .lp-mind--anim .lp-mind__card,.lp .lp-mind--anim .lp-mind__cta{',
    '    opacity:1!important;transform:none!important}}',
    '@media print{.lp .lp-mind--anim .lp-mind__check,.lp .lp-mind--anim .lp-mind__card,.lp .lp-mind--anim .lp-mind__cta{',
    '  opacity:1!important;transform:none!important}}'
  ].join('\n');

  /* ── 업종 판별 (스크롤텔링 2차 카피용) ────────────────────────
     page_data 에는 업종 이름이 따로 없습니다(eyebrow 에 섞여 있습니다).
     이름·지역줄·메뉴 제목·강점 문장을 훑어 업종을 고르고,
     못 찾으면 테마로 대신합니다. 그래서 업종을 비워 둔 시안도
     자기 톤의 카피를 받습니다 — 이게 폴백입니다. */
  var IND_RULES = [
    [/수출|통관|선적/, '자동차·수출'],
    [/중고차|매매|매물/, '자동차·중고차'],
    [/정비|카센터|타이어|엔진|판금|도색|오일/, '자동차·정비'],
    [/영상 제작|숏폼|릴스|영상 편집|모션|콘텐츠 제작|촬영 대행/, '영상·숏폼 제작'],
    [/사진관|웨딩|스냅|인물 사진|프로필 촬영|촬영 스튜디오/, '사진관·웨딩'],
    [/인테리어|시공|리모델링|도배|장판|마루|주방|욕실/, '인테리어·시공'],
    [/청소|이사|세탁|입주|정리수납/, '청소·이사·생활'],
    [/변호사|법률|법무|세무|회계|노무사|전문직|상담소/, '전문직·상담'],
    [/피부과|성형|치과|한의원|의원|병원|진료|클리닉/, '병원·의원'],
    [/네일|뷰티|헤어|미용|속눈썹|왁싱|피부관리|에스테틱/, '뷰티·네일'],
    [/필라테스|요가|헬스|크로스핏|운동|골프|재활/, '운동·스튜디오'],
    [/펜션|숙소|스테이|게스트하우스|호텔|민박/, '펜션·숙소'],
    [/꽃|플라워|화훼/, '꽃집·플라워'],
    [/공방|원목|가구|목공|도자|가죽|캔들|공예/, '공방·원목가구'],
    [/클래스|학원|교육|아카데미|강의|수강|레슨|과외/, '교육·클래스'],
    [/쇼핑몰|제품|스토어|공식몰|판매|쇼핑/, '쇼핑몰·제품'],
    [/반려|애견|강아지|고양이|펫/, '반려동물'],
    [/여행|체험|투어|레저|액티비티/, '여행·체험'],
    [/식당|레스토랑|다이닝|카페|베이커리|커피|브런치|한식|일식|양식|분식|치킨|고기|주점/, '식당·카페']
  ];
  var THEME_IND = {
    cafe: '식당·카페', noir: '식당·카페', rose: '뷰티·네일', clean: '청소·이사·생활',
    dark: '사진관·웨딩', interior: '인테리어·시공', clinic: '병원·의원', lawyer: '전문직·상담',
    exportcar: '자동차·수출', flower: '꽃집·플라워', stay: '펜션·숙소', academy: '교육·클래스',
    atelier: '공방·원목가구', sage: '운동·스튜디오', cream: '운동·스튜디오'
  };

  /* 업종 19종을 고객이 페이지를 보는 방식으로 6묶음 + 폴백으로 묶습니다.
     같은 묶음이라도 업종 이름이 제목에 들어가 문장이 달라 보입니다. */
  var IND_TONE = {
    '식당·카페': 'visit', '꽃집·플라워': 'visit',
    '뷰티·네일': 'book', '운동·스튜디오': 'book', '병원·의원': 'book',
    '사진관·웨딩': 'book', '반려동물': 'book',
    '전문직·상담': 'consult', '인테리어·시공': 'consult', '자동차·수출': 'consult',
    '자동차·중고차': 'consult', '자동차·정비': 'consult', '영상·숏폼 제작': 'consult',
    '쇼핑몰·제품': 'buy',
    '펜션·숙소': 'experience', '여행·체험': 'experience', '교육·클래스': 'experience',
    '공방·원목가구': 'experience',
    '청소·이사·생활': 'care'
  };
  /* ── 업종별 고객용 카피 (2026-12-12) ─────────────────────────
     예전 문구는 페이지를 만든 사람이 자기 페이지를 설명하는 말이었습니다.
     손님이 화면을 내리는 동안 무슨 생각을 하는지, 답을 어떤 순서로
     놓았는지 같은 해설이지, 그 가게에 온 손님에게 할 말은 아니었습니다.
     여기 있는 문장은 전부 '그 가게 손님에게 직접 하는 말'로만 씁니다.

       kicker · head · sub — 손님에게 거는 첫마디
       checks            — 손님이 실제로 겪는 고민 3가지
       steps             — 그 고민을 이 곳이 어떻게 푸는지, 약속 3가지
       cta               — 예약·상담 버튼 위에 놓는 한 줄
       ba                — 이용 전(고민) / 이용 후(해결) 비교 화면

     업종 이름을 못 골랐으면 TONE_COPY(6묶음), 그것도 없으면
     COPY_FALLBACK 으로 내려갑니다. */
  var IND_COPY = {
    '식당·카페': {
      kicker: '가기 전에',
      head: '가기 전에\n이런 게 궁금하시죠',
      sub: '오늘 갈지 정하기 전에 확인하시는 세 가지입니다.',
      checks: [
        '오늘 문을 여는지, 몇 시까지 하는지',
        '주차가 되는지, 예약 없이 가도 되는지',
        '사진에 보이던 메뉴와 가격이 그대로인지'
      ],
      steps: [
        { t: '오늘 영업시간과 자리', d: '문 여는 시간과 예약 가능한 자리를 같은 화면에서 봅니다' },
        { t: '메뉴 사진과 가격 먼저', d: '무엇을 먹을지, 얼마인지 정하고 출발합니다' },
        { t: '가지 전에 예약까지', d: '시간과 인원을 정했다면 버튼 하나로 자리를 잡아 둡니다' }
      ],
      cta: '오늘 갈지, 지금 정하세요',
      ba: {
        out: '가기 전', in: '다녀온 뒤',
        before: { label: '다른 곳에서', head: '문 여는 시간도\n가서야 알았습니다', p: '주차가 되는지도 몰랐고', p2: '메뉴 가격은 물어봐야 했습니다', foot: '헛걸음하고 돌아왔습니다' },
        after: { label: '이 곳에서', head: '오늘 빈자리와\n영업시간이 먼저 보입니다', p: '메뉴와 가격까지 보고 출발합니다', foot: '예약하고 갑니다' }
      }
    },

    '뷰티·네일': {
      kicker: '걱정되는 세 가지',
      head: '혹시 이런 점 때문에\n고민하셨나요',
      sub: '네일샵을 알아보실 때 가장 많이 확인하시는 세 가지입니다.',
      checks: [
        '손톱이 얇아져서 한동안 쉬어야 하나 고민될 때',
        '사진과 다른 결과물이 나올까 걱정될 때',
        '꼼꼼한 1:1 케어를 원할 때'
      ],
      steps: [
        { t: '손상 걱정 없는 맞춤 케어', d: '얇아진 손톱은 상태를 보고 강도를 낮춰 시술합니다' },
        { t: '시술 전 가격·디자인 투명 안내', d: '디자인과 금액을 먼저 확인하고 시작합니다' },
        { t: '4주 뒤에도 들뜸 없는 유지력', d: '다음 달까지 버티는 걸 기준으로 마무리합니다' }
      ],
      cta: '얇아진 손톱도 4주는 갑니다',
      ba: {
        out: '시술 전', in: '시술 뒤',
        before: { label: '다른 곳에서', head: '손톱이 얇아져서\n또 쉬어야 할까 봐', p: '가격도 디자인도 물어봐야 알았고', p2: '사진과 다르게 나올까 걱정됐습니다', foot: '한 번 가보기가 망설여졌습니다' },
        after: { label: '이 곳에서', head: '얇아진 손톱도\n4주는 버팁니다', p: '디자인과 가격을 먼저 확인하고 시작합니다', foot: '들뜸 없이 오래 가는 손끝' }
      }
    },

    '청소·이사·생활': {
      kicker: '맡기기 전에',
      head: '맡기기 전에\n이런 게 걱정되시죠',
      sub: '세탁·청소·이사를 맡길 때 확인하시는 세 가지입니다.',
      checks: [
        '얼마인지, 어디까지 포함인지 먼저 알고 싶을 때',
        '누가 오는지, 맡긴 것이 어떻게 돌아오는지 궁금할 때',
        '빠진 곳이나 얼룩이 남으면 어쩌나 걱정될 때'
      ],
      steps: [
        { t: '방문 전 확정 견적', d: '분량과 상태를 보고 금액을 먼저 정합니다' },
        { t: '맡긴 것마다 진행 확인', d: '어디까지 됐는지 사진과 문자로 알려 드립니다' },
        { t: '빠진 곳은 다시', d: '얼룩이나 빠진 곳이 있으면 다시 가서 처리합니다' }
      ],
      cta: '견적부터 받아 보세요',
      ba: {
        out: '맡기기 전', in: '받은 뒤',
        before: { label: '다른 곳에서', head: '얼룩이 빠질지\n말해 주는 곳이 없었습니다', p: '금액도, 며칠 걸리는지도', p2: '맡기고 나서야 알았습니다', foot: '한 번 맡기기가 불안했습니다' },
        after: { label: '이 곳에서', head: '얼룩까지 확인하고\n약속한 날 돌아옵니다', p: '맡기기 전에 금액과 기간을 먼저 안내받습니다', foot: '찾으러 가지 않아도 됩니다' }
      }
    },

    '사진관·웨딩': {
      kicker: '촬영 전에',
      head: '촬영을 앞두고\n이런 게 걱정되시죠',
      sub: '사진관을 처음 알아볼 때 확인하시는 세 가지입니다.',
      checks: [
        '보정하면 내 얼굴이 아닌 것처럼 바뀔까 걱정될 때',
        '원본도 받을 수 있는지 궁금할 때',
        '촬영 날 어색해서 표정이 굳을까 걱정될 때'
      ],
      steps: [
        { t: '얼굴은 그대로, 빛만 정리', d: '이목구비는 건드리지 않고 톤과 광만 다듬습니다' },
        { t: '촬영 원본 전부 제공', d: '고른 컷이 아니어도 원본을 모두 드립니다' },
        { t: '하루 한 팀, 충분한 시간', d: '다음 팀을 기다리게 하지 않고 촬영합니다' }
      ],
      cta: '얼굴은 그대로, 사진만 새로',
      ba: {
        out: '촬영 전', in: '사진 받은 뒤',
        before: { label: '다른 곳에서', head: '보정이 두려워서\n사진을 미뤘습니다', p: '얼굴이 바뀔까 봐, 잘 안 나올까 봐', p2: '원본은 받을 수 있는지도 몰랐습니다', foot: '찍고 나서 후회할까 봐' },
        after: { label: '이 곳에서', head: '얼굴은 그대로,\n빛만 정리됐습니다', p: '원본까지 받아서 직접 골랐습니다', foot: '지금 내 얼굴로 남은 사진' }
      }
    },

    '인테리어·시공': {
      kicker: '공사 전에',
      head: '공사를 맡기기 전,\n이런 게 걱정되시죠',
      sub: '견적과 공정에서 가장 많이 확인하시는 세 가지입니다.',
      checks: [
        '견적서에 없던 금액이 마지막에 붙을까 걱정될 때',
        '중간에 다른 업체로 넘어갈까 걱정될 때',
        '공사가 언제 끝나는지 몰라 답답할 때'
      ],
      steps: [
        { t: '실측 뒤 항목별 견적', d: '철거·자재·인건비를 한 장에 적어 보냅니다' },
        { t: '직영 팀이 끝까지', d: '중간에 다른 업체로 넘기지 않습니다' },
        { t: '매일 공정 사진 공유', d: '어디까지 했는지 그날 사진으로 알려 드립니다' }
      ],
      cta: '견적 그대로 끝나는 공사',
      ba: {
        out: '상담 전', in: '상담 뒤',
        before: { label: '다른 곳에서', head: '견적서 금액이\n마지막 날 달라질까 봐', p: '철거비와 폐기물 처리도 따로였고', p2: '자재 이름은 적혀 있지 않았습니다', foot: '계약 전에 견적을 못 믿겠습니다' },
        after: { label: '이 곳에서', head: '항목과 자재가\n한 장에 적혀 옵니다', p: '추가금은 사진과 금액을 확인한 뒤에만 생깁니다', foot: '견적 그대로 끝나는 공사' }
      }
    },

    '병원·의원': {
      kicker: '진료 전에',
      head: '진료를 받기 전,\n이런 게 걱정되시죠',
      sub: '병원을 고를 때 가장 많이 확인하시는 세 가지입니다.',
      checks: [
        '증상 원인을 제대로 듣지 못하고 나올까 걱정될 때',
        '정말 필요한 치료인지, 비용은 얼마인지 알고 싶을 때',
        '대기 없이 예약한 시간에 진료받고 싶을 때'
      ],
      steps: [
        { t: '충분한 진료 시간', d: '궁금한 것을 다 물어보실 수 있게 시간을 잡습니다' },
        { t: '치료보다 설명이 먼저', d: '왜 그런지 이해하고 시작합니다' },
        { t: '예약제로 기다림 없이', d: '예약한 시간에 바로 진료합니다' }
      ],
      cta: '설명 듣고 시작하세요',
      ba: {
        out: '진료 전', in: '진료 뒤',
        before: { label: '다른 곳에서', head: '무엇이 문제인지\n듣지 못하고 나왔습니다', p: '대기는 길고 설명은 짧았습니다', p2: '비용이 얼마일지도 몰랐습니다', foot: '다음에 또 갈까 망설여졌습니다' },
        after: { label: '이 곳에서', head: '왜 아픈지부터\n설명을 들었습니다', p: '치료 계획과 비용을 미리 안내받습니다', foot: '납득하고 시작하는 치료' }
      }
    },

    '전문직·상담': {
      kicker: '상담 전에',
      head: '상담을 알아보실 때,\n이런 게 걸리시죠',
      sub: '처음 연락하기 전에 확인하시는 세 가지입니다.',
      checks: [
        '내 경우도 맡아 주실지 먼저 알고 싶을 때',
        '비용이 어떤 기준으로 정해지는지 궁금할 때',
        '전화로 말하기 부담스러울 때'
      ],
      steps: [
        { t: '맡는 일과 맡지 않는 일', d: '내 경우가 되는지 먼저 알려 드립니다' },
        { t: '비용의 기준부터', d: '금액보다 무엇에 따라 달라지는지를 설명합니다' },
        { t: '한 줄 문의로 시작', d: '전화 대신 글로 남기셔도 됩니다' }
      ],
      cta: '어디서부터 할지 정리해 드립니다',
      ba: {
        out: '상담 전', in: '상담 뒤',
        before: { label: '다른 곳에서', head: '어디서부터 손대야\n할지 몰랐습니다', p: '여러 곳에 물어봐도 말이 달랐고', p2: '비용 기준도 들을 수 없었습니다', foot: '결국 아무 데도 못 갔습니다' },
        after: { label: '이 곳에서', head: '해야 할 일이\n순서대로 정리됐습니다', p: '기한과 준비물까지 한 장으로 받았습니다', foot: '다음에 할 일이 보입니다' }
      }
    },

    '자동차·수출': {
      kicker: '수출 맡기기 전에',
      head: '수출을 맡기기 전,\n이런 게 걱정되시죠',
      sub: '차를 넘기기 전에 확인하시는 세 가지입니다.',
      checks: [
        '서류가 하나라도 빠지면 차가 묶일까 걱정될 때',
        '지금 어디까지 진행됐는지 알고 싶을 때',
        '선적 일정에 맞춰 나갈 수 있을지 궁금할 때'
      ],
      steps: [
        { t: '말소·수출신고·통관 한 창구', d: '서류를 들고 여기저기 다니지 않아도 됩니다' },
        { t: '단계마다 사진과 서류', d: '어디까지 됐는지 바로 알려 드립니다' },
        { t: '항구·선사 일정 맞춘 선적', d: '가능한 배편을 비교해 날짜를 잡습니다' }
      ],
      cta: '서류부터 선적까지 한 번에',
      ba: {
        out: '맡기기 전', in: '선적 뒤',
        before: { label: '다른 곳에서', head: '서류가 빠져서\n차가 묶일까 봐', p: '어디까지 됐는지 물어야만 알았고', p2: '선적일은 계속 미뤄졌습니다', foot: '맡기고 나면 끝이라는 말이 안 믿겼습니다' },
        after: { label: '이 곳에서', head: '서류부터 선적까지\n한 곳에서 끝났습니다', p: '단계마다 사진과 서류를 받았습니다', foot: '배 떠난 날까지 확인됩니다' }
      }
    },

    '꽃집·플라워': {
      kicker: '주문 전에',
      head: '꽃을 보내기 전에\n이런 게 걱정되시죠',
      sub: '선물할 때 가장 많이 확인하시는 세 가지입니다.',
      checks: [
        '사진과 다른 꽃이 도착할까 걱정될 때',
        '오늘 바로 보낼 수 있는지 궁금할 때',
        '예산 안에서 제일 예쁘게 되는지 알고 싶을 때'
      ],
      steps: [
        { t: '보내기 전 사진 확인', d: '포장을 마친 모습을 먼저 보여 드립니다' },
        { t: '오전 주문은 오후 도착', d: '당일 준비되는 시간을 미리 알려 드립니다' },
        { t: '예산 맞춤 구성', d: '금액을 말씀하시면 그 안에서 제일 낫게 짭니다' }
      ],
      cta: '오늘 배송 가능 여부 확인하기',
      ba: {
        out: '주문 전', in: '도착한 뒤',
        before: { label: '다른 곳에서', head: '사진과 다른 꽃이\n도착할까 봐', p: '예산을 말해도 어떻게 나올지', p2: '보내고 나서야 알았습니다', foot: '선물이 민망해질까 걱정됐습니다' },
        after: { label: '이 곳에서', head: '보내기 전에\n사진으로 먼저 봤습니다', p: '예산 안에서 제일 나은 구성으로 맞춰졌습니다', foot: '받는 분이 같은 모습으로 받습니다' }
      }
    },

    '펜션·숙소': {
      kicker: '예약 전에',
      head: '숙소를 고를 때\n이런 게 걱정되시죠',
      sub: '사진과 후기만 보고 예약할 때 확인하시는 세 가지입니다.',
      checks: [
        '사진보다 좁거나 낡으면 어쩌나 걱정될 때',
        '다른 손님과 마주치지 않는지 궁금할 때',
        '취소·환불 기준이 어떻게 되는지 알고 싶을 때'
      ],
      steps: [
        { t: '한 팀만 쓰는 독채', d: '다른 손님과 마주치지 않습니다' },
        { t: '주인이 직접 관리', d: '청소와 정리를 맡기지 않고 직접 합니다' },
        { t: '취소 기준 먼저 안내', d: '예약 전에 규정을 분명히 알려 드립니다' }
      ],
      cta: '남은 날짜 확인하기',
      ba: {
        out: '예약 전', in: '머문 뒤',
        before: { label: '다른 곳에서', head: '사진과 다른 방이면\n어쩌나', p: '취소 규정은 결제하고 나서 봤고', p2: '옆방 소리에 잠을 설쳤습니다', foot: '한 번 가보고 후회했습니다' },
        after: { label: '이 곳에서', head: '우리 일행만 쓰는\n조용한 하루', p: '예약 전에 취소 기준까지 확인했습니다', foot: '사진 그대로인 방' }
      }
    },

    '교육·클래스': {
      kicker: '수강 전에',
      head: '수업을 알아볼 때\n이런 게 걱정되시죠',
      sub: '처음 배우는 분들이 가장 많이 확인하시는 세 가지입니다.',
      checks: [
        '처음이라 따라갈 수 있을까 걱정될 때',
        '배우고 나서 실제로 쓸 수 있는지 궁금할 때',
        '수업료와 시간이 맞는지 먼저 알고 싶을 때'
      ],
      steps: [
        { t: '소수 정원, 한 명씩', d: '손이 필요한 순간에 바로 봐 드립니다' },
        { t: '설명보다 직접 해 보기', d: '듣는 시간보다 해 보는 시간을 더 잡습니다' },
        { t: '수업 뒤 피드백', d: '무엇을 고치면 되는지 알려 드립니다' }
      ],
      cta: '배운 만큼 남는 수업',
      ba: {
        out: '수강 전', in: '수강 뒤',
        before: { label: '다른 곳에서', head: '돈만 내고\n남는 게 없을까 봐', p: '강의는 좋았는데 혼자 하려니 막혔고', p2: '어디서 막혔는지도 몰랐습니다', foot: '배워도 못 쓸까 걱정됐습니다' },
        after: { label: '이 곳에서', head: '내 걸로 하나씩\n만들어 봤습니다', p: '끝나고 무엇을 고칠지 피드백을 받았습니다', foot: '혼자서도 이어집니다' }
      }
    },

    '자동차·중고차': {
      kicker: '차를 보기 전에',
      head: '중고차를 볼 때\n이런 게 걱정되시죠',
      sub: '사진과 말만으로 차를 골라야 할 때 확인하시는 세 가지입니다.',
      checks: [
        '사진에 없는 흠이 있으면 어쩌나 걱정될 때',
        '주행거리와 사고 이력을 믿을 수 있을지 궁금할 때',
        '계약 전에 보증 범위를 알고 싶을 때'
      ],
      steps: [
        { t: '전면·측면·계기판·하부 실사', d: '찍은 그대로 올립니다' },
        { t: '성능점검 기록 공개', d: '계약 전에 기록부를 먼저 보여 드립니다' },
        { t: '보증 기준 서면 안내', d: '어디까지 보증인지 종이에 적어 드립니다' }
      ],
      cta: '매물 상태 확인하기',
      ba: {
        out: '보기 전', in: '받은 뒤',
        before: { label: '다른 곳에서', head: '사진 두 장으로\n차를 사야 했습니다', p: '하부와 계기판은 볼 수 없었고', p2: '성능점검 기록은 계약 뒤에 봤습니다', foot: '사고 나서야 알게 되는 일' },
        after: { label: '이 곳에서', head: '사진으로 먼저\n다 보고 정했습니다', p: '하부와 계기판까지 실사로 확인했습니다', foot: '계약 전에 다 본 차' }
      }
    },

    '자동차·정비': {
      kicker: '맡기기 전에',
      head: '정비를 맡길 때\n이런 게 걸리시죠',
      sub: '차를 맡기기 전에 확인하시는 세 가지입니다.',
      checks: [
        '무엇을 왜 바꾸는지 모른 채 결제할까 걱정될 때',
        '순정과 호환 부품 중 무엇이 나은지 궁금할 때',
        '작업이 제대로 됐는지 확인하고 싶을 때'
      ],
      steps: [
        { t: '교체 전 부품과 이유', d: '무엇이 왜 필요한지 보여 드리고 진행합니다' },
        { t: '순정·호환 견적 비교', d: '둘 다 견적 내어 고르시게 합니다' },
        { t: '작업 전후 사진', d: '들어낸 부품과 작업 모습을 남겨 드립니다' }
      ],
      cta: '바꾼 이유부터 보여 드립니다',
      ba: {
        out: '맡기기 전', in: '찾은 뒤',
        before: { label: '다른 곳에서', head: '왜 갈아야 하는지\n듣지 못했습니다', p: '견적만 받고 결제했고', p2: '들어낸 부품은 보지도 못했습니다', foot: '다음에도 갈까 망설여졌습니다' },
        after: { label: '이 곳에서', head: '바꾼 이유와 부품을\n보고 결정했습니다', p: '작업 전후 사진을 받았습니다', foot: '다음에 또 맡길 곳' }
      }
    },

    '영상·숏폼 제작': {
      kicker: '맡기기 전에',
      head: '영상을 맡기기 전,\n이런 게 걱정되시죠',
      sub: '제작을 알아볼 때 대표님이 먼저 확인하시는 세 가지입니다.',
      checks: [
        '영상은 잘 나왔는데 문의가 안 올까 걱정될 때',
        '계약이 끝나면 남는 게 없을까 걱정될 때',
        '우리 업종을 몰라 뻔한 영상이 나올까 걱정될 때'
      ],
      steps: [
        { t: '조회수가 아니라 문의로', d: '영상의 마지막을 상담으로 잇습니다' },
        { t: '기획안·원본·계정 인계', d: '끝나도 남는 자료를 그대로 드립니다' },
        { t: '첫 달 반응 보고 보정', d: '첫 3초와 자막을 한 번 더 다듬습니다' }
      ],
      cta: '첫 3초부터 문의까지 잇습니다',
      ba: {
        out: '맡기기 전', in: '맡긴 뒤',
        before: { label: '다른 곳에서', head: '문의는 없고\n조회수만 남았습니다', p: '영상은 예뻤는데 무엇을 말하는지 몰랐고', p2: '계약이 끝나니 남는 게 없었습니다', foot: '다시 처음부터 시작' },
        after: { label: '이 곳에서', head: '첫 3초부터\n문의까지 이어졌습니다', p: '계정과 원본, 기획안을 그대로 받았습니다', foot: '끝나도 남는 자산' }
      }
    },

    '쇼핑몰·제품': {
      kicker: '주문 전에',
      head: '주문하기 전에\n이런 게 걱정되시죠',
      sub: '사진만 보고 사야 할 때 확인하시는 세 가지입니다.',
      checks: [
        '실물이 사진과 같을지 걱정될 때',
        '교환·환불이 어떻게 되는지 먼저 알고 싶을 때',
        '언제쯤 받을 수 있는지 궁금할 때'
      ],
      steps: [
        { t: '찍은 그대로의 실물 사진', d: '보정한 컷만 올리지 않습니다' },
        { t: '교환·환불 기준 먼저', d: '결제 전에 규정을 분명히 적어 둡니다' },
        { t: '출고일과 도착일 안내', d: '언제 받는지 미리 알려 드립니다' }
      ],
      cta: '재고와 배송일 확인하기',
      ba: {
        out: '주문 전', in: '받은 뒤',
        before: { label: '다른 곳에서', head: '사진과 다른 게\n오면 어쩌지', p: '교환 규정은 결제 뒤에 봤고', p2: '언제 올지도 몰랐습니다', foot: '한 번 사기가 망설여졌습니다' },
        after: { label: '이 곳에서', head: '사진 그대로\n도착했습니다', p: '교환 기준과 도착일을 먼저 확인했습니다', foot: '다음에도 여기서 삽니다' }
      }
    },

    '반려동물': {
      kicker: '맡기기 전에',
      head: '아이를 맡기기 전,\n이런 게 걱정되시죠',
      sub: '처음 맡길 때 확인하시는 세 가지입니다.',
      checks: [
        '우리 아이가 낯설어 힘들어할까 걱정될 때',
        '맡기는 동안 어떻게 지내는지 궁금할 때',
        '한 아이만 봐 주는지 확인하고 싶을 때'
      ],
      steps: [
        { t: '예약제로 한 마리씩', d: '다른 아이와 겹치지 않게 시간을 잡습니다' },
        { t: '관리 중 사진 전송', d: '어떻게 지내는지 바로 보내 드립니다' },
        { t: '싫어하면 중간에 멈춤', d: '무리시키지 않고 상태를 먼저 봅니다' }
      ],
      cta: '한 마리씩 봅니다',
      ba: {
        out: '맡기기 전', in: '데리고 온 뒤',
        before: { label: '다른 곳에서', head: '여러 아이들 사이에\n두고 왔습니다', p: '어떻게 지내는지 알 수 없었고', p2: '데리고 오니 지쳐 있었습니다', foot: '다시 맡기기가 망설여졌습니다' },
        after: { label: '이 곳에서', head: '한 마리씩,\n같은 자리에서 봤습니다', p: '하는 동안 사진을 받았습니다', foot: '아이가 편하게 돌아옵니다' }
      }
    },

    '여행·체험': {
      kicker: '예약 전에',
      head: '체험을 예약할 때\n이런 게 궁금하시죠',
      sub: '처음이라면 더 확인하게 되는 세 가지입니다.',
      checks: [
        '처음이라 어디서부터 준비할지 막막할 때',
        '비가 오면 어떻게 되는지 궁금할 때',
        '당일 예약금 없이 갈 수 있는지 알고 싶을 때'
      ],
      steps: [
        { t: '난이도와 걸리는 시간', d: '내가 할 수 있는지 먼저 알려 드립니다' },
        { t: '준비물과 제공 물품', d: '무엇을 가져오면 되는지 정리해 드립니다' },
        { t: '우천·당일 취소 기준', d: '날씨가 안 좋으면 미리 연락 드립니다' }
      ],
      cta: '체험 날짜 확인하기',
      ba: {
        out: '예약 전', in: '다녀온 뒤',
        before: { label: '다른 곳에서', head: '처음이라 뭘 준비할지\n몰랐습니다', p: '비가 오면 어떻게 되는지도', p2: '가서 물어봐야 했습니다', foot: '망설이다 날짜를 놓쳤습니다' },
        after: { label: '이 곳에서', head: '빈손으로 가도\n됐습니다', p: '준비물과 우천 기준을 미리 알았습니다', foot: '날짜만 정하면 됩니다' }
      }
    },

    '공방·원목가구': {
      kicker: '주문 전에',
      head: '가구를 주문할 때\n이런 게 걱정되시죠',
      sub: '사진으로 고르고 주문할 때 확인하시는 세 가지입니다.',
      checks: [
        '사진과 다른 나무 결이 올까 걱정될 때',
        '집 크기에 맞는지 실측 없이 사도 되는지 궁금할 때',
        '만들어 주는 기간이 얼마나 걸릴지 알고 싶을 때'
      ],
      steps: [
        { t: '실물 사진 먼저 확인', d: '결과 나무 상태를 찍어 보여 드립니다' },
        { t: '치수·수종 상담', d: '놓을 자리를 알려 주시면 맞춰 짭니다' },
        { t: '제작 기간 약속', d: '완성 날짜를 정해 드립니다' }
      ],
      cta: '오래 쓸 가구 하나',
      ba: {
        out: '주문 전', in: '받은 뒤',
        before: { label: '다른 곳에서', head: '사진과 다른 결이면\n어쩌나', p: '치수가 맞을지도 모른 채', p2: '주문했습니다', foot: '반품하기도 번거로웠습니다' },
        after: { label: '이 곳에서', head: '결도 치수도\n상담한 그대로', p: '제작 기간을 미리 약속받았습니다', foot: '오래 쓸 가구 하나' }
      }
    },

    '운동·스튜디오': {
      kicker: '등록 전에',
      head: '수업을 등록할 때\n이런 게 걱정되시죠',
      sub: '처음 시작하는 분들이 확인하시는 세 가지입니다.',
      checks: [
        '처음이라 자세를 못 따라갈까 걱정될 때',
        '인원이 많아 제대로 봐 주지 않을까 걱정될 때',
        '무리한 동작으로 다칠까 걱정될 때'
      ],
      steps: [
        { t: '소수 정예, 한 명씩', d: '한 타임 인원을 제한합니다' },
        { t: '기초부터 무리 없이', d: '할 수 있는 범위에서 시작합니다' },
        { t: '동작 개수보다 자세', d: '정확한 자세를 먼저 봅니다' }
      ],
      cta: '한 명씩, 내 몸에 맞춰 봅니다',
      ba: {
        out: '등록 전', in: '다닌 뒤',
        before: { label: '다른 곳에서', head: '여러 명 사이에서\n자세는 봐 주지 않았습니다', p: '동작만 따라하다 다칠 뻔했고', p2: '효과도 없이 그만뒀습니다', foot: '돈만 내고 끝났습니다' },
        after: { label: '이 곳에서', head: '한 명씩,\n내 몸에 맞춰 봤습니다', p: '기초부터 무리 없이 시작했습니다', foot: '아프던 곳이 편해졌습니다' }
      }
    }
  };

  /* 업종을 못 골랐을 때 — 고객이 페이지를 보는 방식 6묶음 */
  var TONE_COPY = {
    visit: {
      kicker: '가기 전에',
      head: '오늘 갈지 정하기 전,\n이런 게 궁금하시죠',
      sub: '가시기 전에 확인하시는 세 가지입니다.',
      checks: ['오늘 문을 여는지, 몇 시까지 하는지', '주차가 되는지, 예약 없이 가도 되는지', '사진에 보이던 메뉴와 가격이 그대로인지'],
      steps: [
        { t: '오늘 영업시간과 자리', d: '문 여는 시간과 예약 가능한 자리를 함께 봅니다' },
        { t: '메뉴와 가격 먼저', d: '무엇을 고를지, 얼마인지 정하고 갑니다' },
        { t: '가지 전에 예약', d: '시간과 인원을 정하면 그 자리에서 잡아 둡니다' }
      ],
      cta: '오늘 갈지, 지금 정하세요',
      ba: {
        out: '가기 전', in: '다녀온 뒤',
        before: { label: '다른 곳에서', head: '문 여는 시간도\n가서야 알았습니다', p: '주차가 되는지도 몰랐고', p2: '가격은 물어봐야 했습니다', foot: '헛걸음하고 돌아왔습니다' },
        after: { label: '이 곳에서', head: '오늘 빈자리와\n영업시간이 먼저 보입니다', p: '메뉴와 가격까지 보고 출발합니다', foot: '예약하고 갑니다' }
      }
    },
    book: {
      kicker: '예약 전에',
      head: '예약하기 전에\n이런 게 걱정되시죠',
      sub: '알아보실 때 가장 많이 확인하시는 세 가지입니다.',
      checks: ['원하는 시간에 자리가 있을지', '가격이 미리 보이는지', '실제 결과물이 사진과 같은지'],
      steps: [
        { t: '빈 시간과 걸리는 시간', d: '내 일정에 들어오는지 먼저 확인합니다' },
        { t: '가격과 결과물 먼저', d: '금액과 사진을 같은 화면에서 봅니다' },
        { t: '가지 전에 예약', d: '전화를 걸기 전에 시간부터 잡습니다' }
      ],
      cta: '빈 시간부터 확인하세요',
      ba: {
        out: '예약 전', in: '이용한 뒤',
        before: { label: '다른 곳에서', head: '가서야 가격도\n결과도 알았습니다', p: '전화해도 시간이 맞지 않았고', p2: '사진과 다른 경우도 있었습니다', foot: '한 번 가보기가 망설여졌습니다' },
        after: { label: '이 곳에서', head: '시간과 가격을\n먼저 확인하고 예약합니다', p: '결과물 사진까지 보고 정합니다', foot: '예약한 시간에 바로 시작' }
      }
    },
    consult: {
      kicker: '상담 전에',
      head: '상담을 알아보실 때,\n이런 게 걸리시죠',
      sub: '처음 연락하기 전에 확인하시는 세 가지입니다.',
      checks: ['내 경우도 맡아 주시는지', '비용이 어떤 기준인지', '부담 없이 물어볼 수 있는지'],
      steps: [
        { t: '맡는 일과 맡지 않는 일', d: '내 경우가 되는지 먼저 알려 드립니다' },
        { t: '비용의 기준부터', d: '금액보다 무엇에 따라 달라지는지를 봅니다' },
        { t: '한 줄 문의로 시작', d: '전화 대신 글로 남기셔도 됩니다' }
      ],
      cta: '한 줄만 남겨 주세요',
      ba: {
        out: '상담 전', in: '상담 뒤',
        before: { label: '다른 곳에서', head: '어디서부터 손대야\n할지 몰랐습니다', p: '물어봐도 말이 달랐고', p2: '비용 기준도 알 수 없었습니다', foot: '결국 아무 데도 못 갔습니다' },
        after: { label: '이 곳에서', head: '해야 할 일이\n순서대로 정리됐습니다', p: '기한과 준비물까지 한 장으로 받았습니다', foot: '다음에 할 일이 보입니다' }
      }
    },
    buy: {
      kicker: '주문 전에',
      head: '주문하기 전에\n이런 게 걱정되시죠',
      sub: '사진만 보고 사야 할 때 확인하시는 세 가지입니다.',
      checks: ['실물이 사진과 같은지', '교환·환불이 어떻게 되는지', '언제 받을 수 있는지'],
      steps: [
        { t: '실물 사진 그대로', d: '보정한 컷만 올리지 않습니다' },
        { t: '교환·환불 기준 먼저', d: '결제 전에 규정을 적어 둡니다' },
        { t: '출고일과 도착일', d: '언제 받는지 미리 알려 드립니다' }
      ],
      cta: '받는 날짜까지 확인하세요',
      ba: {
        out: '주문 전', in: '받은 뒤',
        before: { label: '다른 곳에서', head: '사진과 다른 게\n오면 어쩌지', p: '교환 규정은 결제 뒤에 봤고', p2: '언제 올지도 몰랐습니다', foot: '한 번 사기가 망설여졌습니다' },
        after: { label: '이 곳에서', head: '사진 그대로\n도착했습니다', p: '교환 기준과 도착일을 먼저 확인했습니다', foot: '다음에도 여기서 삽니다' }
      }
    },
    experience: {
      kicker: '예약 전에',
      head: '처음 해 보실 때\n이런 게 궁금하시죠',
      sub: '알아보실 때 확인하시는 세 가지입니다.',
      checks: ['처음이라 준비할 게 있는지', '내가 할 수 있는 난이도인지', '취소하면 어떻게 되는지'],
      steps: [
        { t: '난이도와 걸리는 시간', d: '내가 할 수 있는지 먼저 알려 드립니다' },
        { t: '준비물과 제공 물품', d: '무엇을 가져오면 되는지 정리해 드립니다' },
        { t: '날짜와 취소 기준', d: '규정을 보고 날짜를 정하시게 합니다' }
      ],
      cta: '날짜만 정하면 됩니다',
      ba: {
        out: '예약 전', in: '다녀온 뒤',
        before: { label: '다른 곳에서', head: '처음이라 뭘 준비할지\n몰랐습니다', p: '가서 물어봐야 알았고', p2: '날짜를 놓치기도 했습니다', foot: '망설이다 그만뒀습니다' },
        after: { label: '이 곳에서', head: '준비물부터\n미리 알았습니다', p: '난이도와 취소 기준까지 확인했습니다', foot: '날짜만 정하면 됩니다' }
      }
    },
    care: {
      kicker: '맡기기 전에',
      head: '맡기기 전에\n이런 게 걱정되시죠',
      sub: '맡길 때 확인하시는 세 가지입니다.',
      checks: ['얼마인지, 어디까지 포함인지', '누가 오는지', '빠진 곳이 있으면 어떻게 되는지'],
      steps: [
        { t: '범위와 금액 먼저', d: '어디까지 포함인지 항목으로 알려 드립니다' },
        { t: '누가 하는지', d: '어떤 팀이 오는지 먼저 밝힙니다' },
        { t: '빠진 곳은 다시', d: '확인하고 다시 처리합니다' }
      ],
      cta: '견적부터 받아 보세요',
      ba: {
        out: '맡기기 전', in: '받은 뒤',
        before: { label: '다른 곳에서', head: '얼마인지\n말해 주는 곳이 없었습니다', p: '어디까지 포함인지도', p2: '맡기고 나서야 알았습니다', foot: '한 번 맡기기가 불안했습니다' },
        after: { label: '이 곳에서', head: '범위와 금액을\n먼저 안내받습니다', p: '맡기기 전에 기간까지 확인했습니다', foot: '빠진 곳은 다시 처리' }
      }
    }
  };

  /* 업종도 묶음도 못 골랐을 때 — 어떤 업종에도 어색하지 않게 */
  var COPY_FALLBACK = {
    kicker: '알아보실 때',
    head: '알아보실 때\n이런 게 궁금하시죠',
    sub: '처음 확인하시는 세 가지입니다.',
    checks: ['찾던 곳이 맞는지', '얼마인지 먼저 알고 싶은지', '부담 없이 물어볼 수 있는지'],
    steps: [
      { t: '무엇을 하는 곳인지 먼저', d: '첫 화면에서 하는 일과 대상을 보여 드립니다' },
      { t: '조건과 비용을 한 화면에', d: '금액과 준비할 것을 함께 적어 둡니다' },
      { t: '한 줄로 문의', d: '전화 대신 글로 남기셔도 됩니다' }
    ],
    cta: '궁금한 것부터 물어보세요',
    ba: {
      out: '이용 전', in: '이용 후',
      before: { label: '다른 곳에서', head: '물어봐야만\n알 수 있었습니다', p: '금액도 조건도', p2: '가서야 알았습니다', foot: '한 번 가보기가 망설여졌습니다' },
      after: { label: '이 곳에서', head: '하는 일과 비용이\n먼저 보입니다', p: '조건까지 같은 화면에서 확인합니다', foot: '정하고 바로 문의' }
    }
  };

  function copyOf(p) {
    var ind = industryOf(p);
    return IND_COPY[ind] || TONE_COPY[IND_TONE[ind]] || COPY_FALLBACK;
  }
  function industryOf(p) {
    var hint = S(p.industry).trim();
    if (hint) {
      if (IND_TONE[hint]) return hint;
      for (var h = 0; h < IND_RULES.length; h++) {
        if (IND_RULES[h][0].test(hint)) return IND_RULES[h][1];
      }
    }
    var hay = [p.name, p.eyebrow, p.menu_title, p.tagline, p.story.title]
      .concat(p.features.map(function (f) { return f.t + ' ' + f.d; }))
      .concat(p.menu.map(function (m) { return m.name; }))
      .join(' ').toLowerCase();
    for (var i = 0; i < IND_RULES.length; i++) {
      if (IND_RULES[i][0].test(hay)) return IND_RULES[i][1];
    }
    return THEME_IND[themeOf(p.theme)] || '';
  }

  /* ── ⓐ 히어로 키워드 하이라이트 ─────────────────────────────
     제목 안에서 ① 숫자·기간 ② 강점 이름 ③ 메뉴 이름 순으로 한 조각을
     찾아 형광펜처럼 눌러 줍니다. 다 없으면 마지막 줄(또는 앞 두 어절)을
     씁니다. 글이 바뀌어도 강조 위치를 지어내지 않고 제목 안에서만 고릅니다. */
  function heroMarkOf(p, head) {
    var raw = S(head).replace(/\n+/g, ' ').trim();
    if (!raw) return '';
    var cands = [];
    var num = raw.match(/\d[\d,.]*\s?(?:%|시간|일|분|초|원|개|명|년|회|배|평|곳|주|개월|가지|컷|석)/);
    if (num) cands.push(num[0].replace(/\s+/g, ''));
    p.features.forEach(function (f) { if (f.t) cands.push(cleanLabel(f.t)); });
    if (p.menu[0] && p.menu[0].name) cands.push(cleanLabel(p.menu[0].name));
    for (var i = 0; i < cands.length; i++) {
      var c = S(cands[i]).replace(/\n+/g, ' ').trim();
      if (!c || c.length < 2 || c.length > 14) continue;
      if (raw.indexOf(c) > -1) return c;
    }
    /* 제목이 두 줄 이상이면 마지막 줄이 가장 센 문장입니다.
       짧으면 그 줄을, 길면 앞 두 어절만 발라 줍니다(문장 전체를 칠하면 무겁습니다). */
    var lines = S(head).split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    if (lines.length > 1) {
      var last = lines[lines.length - 1];
      if (last.length <= 12) return last;
      var words = last.split(/\s+/).filter(Boolean);
      /* 앞 어절이 길면 그것만, 짧으면 두 어절까지 — 조사 하나로 끊기지 않게 */
      var take = (words[0] && words[0].length >= 8) ? 1 : 2;
      var phrase = words.slice(0, take);
      while (phrase.length > 1 && phrase[phrase.length - 1].length <= 1) phrase.pop();
      var out = phrase.join(' ');
      if (out && out !== last && out.length <= 14) return out;
    }
    return '';
  }
  function hlHeadHtml(p, head) {
    var text = S(head);
    var mark = heroMarkOf(p, text);
    var at = mark ? text.indexOf(mark) : -1;
    if (at < 0) return nl2br(text);
    return nl2br(text.slice(0, at)) +
      '<span class="lp-hl">' + nl2br(mark) + '</span>' +
      nl2br(text.slice(at + mark.length));
  }

  /* ── ⓐ 말풍선 꼬리 콜아웃 2개 ──────────────────────────────
     페이지에 실제로 적힌 것만 씁니다 — 강점 이름 · 가격 · 영업시간 · 수치.
     비어 있으면 개수는 줄지만 지어내지는 않습니다. */
  function heroAnnosHtml(p) {
    var out = [];
    function put(v, alt) {
      var t = S(v).replace(/\s+/g, ' ').trim();
      if (!t || t.length > 18) return;
      for (var i = 0; i < out.length; i++) if (out[i].t === t) return;
      if (out.length >= 2) return;
      out.push({ t: t, alt: !!alt });
    }
    put(p.features[0] && cleanLabel(p.features[0].t), false);
    put(p.menu[0] && p.menu[0].price ? (cleanLabel(p.menu[0].name) + ' ' + p.menu[0].price) : '', true);
    if (out.length < 2) put(p.place.hours, true);
    if (out.length < 2 && p.stats[0]) put(p.stats[0].v + ' ' + p.stats[0].k, true);
    if (out.length < 2 && p.features[1]) put(cleanLabel(p.features[1].t), true);
    if (out.length < 2 && p.eyebrow) {
      var tail = S(p.eyebrow).split('·').pop();
      put(tail, true);
    }
    if (!out.length) return '';
    return '<div class="lp-annos">' + out.map(function (x) {
      return '<span class="lp-anno' + (x.alt ? ' lp-anno--alt' : '') + '"><span>' + esc(x.t) + '</span></span>';
    }).join('') + '</div>';
  }

  /* ── ⓑ 이용 전 / 이용 후 슬라이더 ────────────────────────────
     왼쪽은 손님이 다른 곳에서 겪던 일(고민), 오른쪽은 이 곳에서
     그 고민이 풀린 모습입니다. 예전에는 페이지를 만든 사람만 아는
     비교(어떤 페이지 구조가 나은지)라서 손님에게는 의미가 없었습니다.
     compare 데이터가 있으면 그 문장을 그대로 쓰고, 없으면
     업종별 카피(IND_COPY)의 ba 로 채웁니다. */
  function baHtml(p, link) {
    var cp = copyOf(p);
    var bb = cp.ba || COPY_FALLBACK.ba;
    var c = p.compare || {};
    var cb = c.before || {}, ca = c.after || {};
    var afterH = ca.head || bb.after.head;
    var afterP = ca.sub || bb.after.p;
    var afterFoot = ca.tag || bb.after.foot;
    var beforeH = cb.head || bb.before.head;
    var beforeP = (cb.lines && cb.lines[0]) || bb.before.p;
    var beforeP2 = (cb.lines && cb.lines[1]) || bb.before.p2;
    var beforeFoot = cb.tag || bb.before.foot;
    return '<div class="lp-ba" data-ba>' +
      '<div class="lp-ba__stage" role="group" aria-label="이용 전과 후 비교">' +
        '<span class="lp-ba__tag lp-ba__tag--out">' + esc(bb.out) + '</span>' +
        '<span class="lp-ba__tag lp-ba__tag--in">' + esc(bb.in) + '</span>' +
        '<div class="lp-ba__layer lp-ba__layer--before"><div class="lp-ba__mock">' +
          '<p class="lp-ba__eb">' + esc(cb.label || bb.before.label) + '</p>' +
          '<p class="lp-ba__h">' + nl2br(beforeH) + '</p>' +
          '<p class="lp-ba__p">' + nl2br(beforeP) + '</p>' +
          '<div class="lp-ba__dens"><i></i><i></i><i></i><i></i><i></i></div>' +
          '<p class="lp-ba__p">' + nl2br(beforeP2) + '</p>' +
          '<p class="lp-ba__foot">' + nl2br(beforeFoot) + '</p>' +
        '</div></div>' +
        '<div class="lp-ba__layer lp-ba__layer--after"><div class="lp-ba__panel"></div><div class="lp-ba__card">' +
          '<p class="lp-ba__eb">' + esc(ca.label || bb.after.label) + '</p>' +
          '<p class="lp-ba__h">' + nl2br(afterH) + '</p>' +
          (afterP ? '<p class="lp-ba__p">' + nl2br(afterP) + '</p>' : '') +
          '<span class="lp-ba__cta">' + esc(ctaLabel(p)) + ' →</span>' +
          (afterFoot ? '<p class="lp-ba__foot">' + nl2br(afterFoot) + '</p>' : '') +
        '</div></div>' +
        '<div class="lp-ba__divider">' +
          '<button type="button" class="lp-ba__handle" role="slider" aria-label="이용 전과 후를 가르는 손잡이"' +
          ' aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="왼쪽 50퍼센트">↔</button>' +
        '</div>' +
      '</div>' +
      '<p class="lp-ba__hint"><b>↔</b> 손잡이를 좌우로 움직여 보세요</p>' +
    '</div>';
  }

  /* ── ⓒ 고민 → 약속 밴드 ─────────────────────────────────────
     손님에게 직접 거는 말(고민 3가지) → 이 곳이 그 고민을 푸는
     약속 3가지 → 예약 버튼 순서로 점등합니다(스크립트가 담당).
     스크립트가 없거나 reduced-motion 이면 처음부터 다 켜진 채로 보입니다. */
  function mindHtml(p, link) {
    var tone = copyOf(p);
    return '<section class="lp-mind" id="mind">' +
      '<div class="lp-mind__in">' +
        '<p class="lp-kicker">' + esc(tone.kicker) + '</p>' +
        '<h2 class="lp-h2 lp-mind__h">' + nl2br(tone.head) + '</h2>' +
        '<p class="lp-mind__sub">' + nl2br(tone.sub) + '</p>' +
        '<ul class="lp-mind__checks">' + tone.checks.map(function (q) {
          return '<li class="lp-mind__check"><span class="lp-mind__tick" aria-hidden="true">✓</span><span>' + esc(q) + '</span></li>';
        }).join('') + '</ul>' +
        '<ol class="lp-mind__steps">' + tone.steps.map(function (s, i) {
          return '<li class="lp-mind__card"><span class="lp-mind__no">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
            '<h3 class="lp-mind__t">' + esc(s.t) + '</h3>' +
            '<p class="lp-mind__d">' + esc(s.d) + '</p></li>';
        }).join('') + '</ol>' +
        '<a class="lp-mind__cta" href="' + esc(link || '#contact') + '">' +
          '<b>' + esc(tone.cta) + '</b><span>' + esc(ctaLabel(p)) + ' →</span></a>' +
      '</div></section>';
  }

  function css() {
    return [
'*,*::before,*::after{box-sizing:border-box}',
'html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}',
'html,body{overflow-x:hidden}',
/* overflow-x:hidden 은 body 를 스크롤 상자로 만들어 position:sticky 를 깨뜨립니다.
   clip 을 지원하는 브라우저에서는 같은 효과를 내면서 스크롤 상자를 만들지 않습니다. */
'@supports (overflow:clip){html,body{overflow-x:clip}}',
'body.lp{margin:0;min-height:100vh;padding-bottom:104px;background:var(--bg);color:var(--ink);',
'  font-family:var(--f-body);font-size:16px;line-height:1.78;letter-spacing:-.012em;word-break:keep-all;',
'  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
'.lp{--bg:#FBF7F1;--card:#fff;--ink:#23201B;--muted:#6F675C;--accent:#22483C;--accent-ink:#FBF7F1;',
'  --line:#E4DCCB;--soft:#F3EDDE;--radius:2px;--btn-r:2px;',
'  --f-title:' + NSERIF + ';--f-body:' + P + ';--f-accent:' + CORM + ';',
'  --hero-size:clamp(33px,5.6vw,58px);--hero-weight:400;--hero-track:-.03em;--hero-lh:1.16;',
'  --h2-size:clamp(23px,3.1vw,33px);--h2-weight:500;--h2-track:-.025em;',
'  --pad-x:clamp(20px,5vw,56px);--maxw:1080px}',

/* 테마 토큰 */
'.lp[data-theme="cream"]{--bg:#FBF7F1;--card:#FFFFFF;--ink:#23201B;--muted:#6E6559;--accent:#22483C;--accent-ink:#FBF7F1;--line:#E4DCCB;--soft:#F3EDDE;--radius:2px}',
'.lp[data-theme="rose"]{--bg:#FFF8F9;--card:#FFFFFF;--ink:#2C2024;--muted:#7A6267;--accent:#8E2740;--accent-ink:#FFFFFF;--line:#F0DBE0;--soft:#FBE9ED;--radius:999px}',
'.lp[data-theme="clean"]{--bg:#FFFFFF;--card:#FFFFFF;--ink:#0E1B2E;--muted:#5A6B80;--accent:#13294B;--accent-ink:#FFFFFF;--line:#DDE5F0;--soft:#F1F6FC;--radius:3px}',
'.lp[data-theme="dark"]{--bg:#0D0D11;--card:#141419;--ink:#F4F1EA;--muted:#A9A5A0;--accent:#FF5A1F;--accent-ink:#0D0D11;--line:#282830;--soft:#17171D;--radius:0px}',
'.lp[data-theme="cafe"]{--bg:#FBF4EA;--card:#FFFDF8;--ink:#2A1C13;--muted:#7C6653;--accent:#6B4226;--accent-ink:#FFF6E9;--line:#EADCC9;--soft:#F4E8D6;--radius:10px}',
'.lp[data-theme="interior"]{--bg:#F3F2EF;--card:#FCFBF9;--ink:#1E211F;--muted:#6B6C66;--accent:#2E332F;--accent-ink:#F6F4EE;--line:#D9D6CE;--soft:#E9E7E0;--radius:2px}',
'.lp[data-theme="clinic"]{--bg:#F5F9F5;--card:#FFFFFF;--ink:#17241D;--muted:#5D6E64;--accent:#2F6B57;--accent-ink:#FFFFFF;--line:#DCE8DF;--soft:#EAF3EC;--radius:999px}',
'.lp[data-theme="lawyer"]{--bg:#FAF8F2;--card:#FFFFFF;--ink:#141B2E;--muted:#575D6D;--accent:#16203A;--accent-ink:#F6EFDD;--line:#E4DCC8;--soft:#F1EBDC;--radius:3px;--gold:#A8842F}',
'.lp[data-theme="exportcar"]{--bg:#070C15;--card:#0F1826;--ink:#E9EFFA;--muted:#93A3BB;--accent:#4C9BFF;--accent-ink:#05101F;--line:#1C2942;--soft:#0E1828;--radius:6px}',
'.lp[data-theme="flower"]{--bg:#FFF7F2;--card:#FFFFFF;--ink:#33241F;--muted:#8B6D64;--accent:#B25C51;--accent-ink:#FFFFFF;--line:#F3E0D8;--soft:#FCEDE6;--radius:999px}',
'.lp[data-theme="stay"]{--bg:#F7F2E7;--card:#FFFDF7;--ink:#2B2419;--muted:#77695A;--accent:#7C6547;--accent-ink:#FFFDF6;--line:#E7DDCA;--soft:#F0E8D9;--radius:2px}',
'.lp[data-theme="academy"]{--bg:#F5F3FF;--card:#FFFFFF;--ink:#191233;--muted:#655C84;--accent:#5B4BE0;--accent-ink:#FFFFFF;--line:#E5DFFB;--soft:#EFEBFE;--radius:999px}',
'.lp[data-theme="atelier"]{--bg:#FCFAF6;--card:#FFFFFF;--ink:#24211C;--muted:#736C61;--accent:#A8865C;--accent-ink:#FFFDF8;--line:#EAE3D7;--soft:#F6F1E8;--radius:0px;--gold:#A8865C}',
'.lp[data-theme="noir"]{--bg:#0B0B0E;--card:#141419;--ink:#EFE9DC;--muted:#9C958A;--accent:#E8DCC0;--accent-ink:#12121A;--line:#26262E;--soft:#17171D;--radius:0px;--gold:#8E7642}',
'.lp[data-theme="sage"]{--bg:#F7F8F5;--card:#FFFFFF;--ink:#20291F;--muted:#66705F;--accent:#2A3B32;--accent-ink:#F7F8F5;--line:#DFE4DA;--soft:#EFF2EC;--radius:14px}',

/* 제목체 · 본문체 (config.js 뒤에 붙는 규칙보다 우선하도록 body.lp 로 시작) */
'.lp[data-theme="cream"]{--f-title:' + NSERIF + ';--f-body:' + P + ';--f-accent:' + CORM + ';--btn-r:2px}',
'.lp[data-theme="rose"]{--f-title:' + GOWUN + ';--f-body:' + P + ';--f-accent:' + CORM + ';--btn-r:999px}',
'.lp[data-theme="clean"]{--f-title:' + PLEX + ';--f-body:' + P + ';--f-accent:' + MONO + ';--btn-r:3px}',
'.lp[data-theme="dark"]{--f-title:' + ARCHIVO + ';--f-body:' + P + ';--f-accent:' + MARC + ';--btn-r:0px}',
'.lp[data-theme="cafe"]{--f-title:' + HAHM + ';--f-body:' + P + ';--f-accent:' + CORM + ';--btn-r:10px}',
'.lp[data-theme="interior"]{--f-title:' + PLEX + ';--f-body:' + P + ';--f-accent:' + MONO + ';--btn-r:2px}',
'.lp[data-theme="clinic"]{--f-title:' + NSERIF + ';--f-body:' + PLEX + ';--f-accent:' + CORM + ';--btn-r:999px}',
'.lp[data-theme="lawyer"]{--f-title:' + NSERIF + ';--f-body:' + PLEX + ';--f-accent:' + MARC + ';--btn-r:3px}',
'.lp[data-theme="exportcar"]{--f-title:' + PLEX + ';--f-body:' + P + ';--f-accent:' + MONO + ';--btn-r:6px}',
'.lp[data-theme="flower"]{--f-title:' + MARU + ';--f-body:' + P + ';--f-accent:' + GOWUN + ';--btn-r:999px}',
'.lp[data-theme="stay"]{--f-title:' + MARU + ';--f-body:' + P + ';--f-accent:' + GOWUN + ';--btn-r:2px}',
'.lp[data-theme="academy"]{--f-title:' + MONTS + ';--f-body:' + P + ';--f-accent:' + MONTS + ';--btn-r:999px}',
'.lp[data-theme="atelier"]{--f-title:' + CORM + ';--f-body:' + P + ';--f-accent:' + NSERIF + ';--btn-r:0px}',
'.lp[data-theme="noir"]{--f-title:' + BODONI + ';--f-body:' + P + ';--f-accent:' + NSERIF + ';--btn-r:0px}',
'.lp[data-theme="sage"]{--f-title:' + GOWUN + ';--f-body:' + P + ';--f-accent:' + NSERIF + ';--btn-r:12px}',

/* 공통 */
'.lp .lp-wrap{max-width:var(--maxw);margin:0 auto;padding:0 var(--pad-x)}',
'.lp h1,.lp h2,.lp h3,.lp h4,.lp p,.lp ul,.lp li,.lp figure,.lp blockquote{margin:0}',
'.lp ul{padding:0;list-style:none}',
'.lp a{color:inherit;text-decoration:none}',
'.lp img{max-width:100%;display:block}',
'.lp a.lp-btn{color:var(--accent-ink)}',
'.lp a.lp-btn--ghost{color:var(--ink)}',
'.lp a.lp-bar-tel,.lp a.lp-bar-call{color:var(--ink)}',
'.lp .lp-bar .lp-bar-call{background:transparent;color:var(--ink);border-color:var(--line);font-weight:600}',

/* ── 상단 안내 띠 ───────────────────────────────────────── */
'.lp .lp-open{position:relative;z-index:6;background:var(--ink);color:var(--onDark,rgba(255,255,255,.9));',
'  font-family:var(--f-body);font-size:11.6px;font-weight:600;letter-spacing:.02em;text-align:center;',
'  padding:9px 46px;line-height:1.55}',
'.lp[data-theme="dark"] .lp-open,.lp[data-theme="noir"] .lp-open,.lp[data-theme="exportcar"] .lp-open{background:#000;color:rgba(255,255,255,.88)}',
'.lp[data-theme="clinic"] .lp-open,.lp[data-theme="flower"] .lp-open,.lp[data-theme="sage"] .lp-open{background:#2F6B57}',
'.lp[data-theme="flower"] .lp-open{background:#8C443C}',
'.lp[data-theme="sage"] .lp-open{background:#2A3B32}',
'.lp[data-theme="academy"] .lp-open{background:#4B3BC4}',
'.lp[data-theme="cafe"] .lp-open{background:#3B2314}',
'.lp .lp-open b{font-weight:800;letter-spacing:.1em;margin-right:7px}',
'.lp .lp-open__in{max-width:var(--maxw);margin:0 auto;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.lp .lp-open__x{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:26px;height:26px;',
'  display:grid;place-items:center;border:0;background:transparent;color:inherit;opacity:.62;',
'  font-size:17px;line-height:1;cursor:pointer;font-family:inherit}',
'.lp .lp-open__x:hover{opacity:1}',

/* ── 브랜드 네비 ─────────────────────────────────────────── */
'.lp .lp-nav{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:18px;',
'  padding:22px 0 20px;border-bottom:1px solid transparent}',
'.lp-nav__brand{font-family:var(--f-accent);font-size:15px;font-weight:600;letter-spacing:.22em;',
'  text-transform:uppercase;color:var(--ink);white-space:nowrap;line-height:1.2}',
'.lp[data-theme="dark"] .lp-nav__brand,.lp[data-theme="exportcar"] .lp-nav__brand,.lp[data-theme="noir"] .lp-nav__brand{letter-spacing:.24em}',
'.lp-nav__menu{display:flex;justify-content:center;gap:clamp(14px,2.4vw,34px);font-family:var(--f-body);font-size:13px;font-weight:600;letter-spacing:.01em}',
'.lp-nav__menu a{color:var(--muted);padding:4px 0;position:relative;transition:color .16s}',
'.lp-nav__menu a:hover{color:var(--ink)}',
'.lp-nav__cta{display:inline-flex;align-items:center;gap:6px;font-family:var(--f-body);font-size:12.3px;font-weight:700;',
'  letter-spacing:.01em;color:var(--ink);border-bottom:1px solid var(--ink);padding-bottom:2px;white-space:nowrap}',
'@media (max-width:719px){',
'  .lp .lp-nav{grid-template-columns:1fr auto;gap:10px;padding:16px 0 12px}',
'  .lp .lp-nav__menu{display:none}',
'  .lp .lp-nav__cta{justify-self:end;text-align:right}',
'  .lp-nav__brand{font-size:13.4px;letter-spacing:.18em}',
'  .lp-nav__cta{font-size:11.6px}',
'}',

/* ── 히어로 ─────────────────────────────────────────────── */
'.lp .lp-hero{padding:clamp(34px,7vw,86px) 0 clamp(24px,3.4vw,40px);position:relative}',
'.lp-hero__in{display:block}',
'.lp-hero--band{margin:0 calc(50% - 50vw);padding:0}',
'.lp-hero--band .lp-hero__in{max-width:var(--maxw);margin:0 auto;padding:clamp(34px,5.4vw,60px) var(--pad-x) clamp(28px,3.6vw,44px)}',
'.lp-poster__chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:22px}',
'.lp-poster__chip{font-size:11.4px;font-weight:600;letter-spacing:.01em;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:5px 12px;background:transparent}',
'.lp-stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:clamp(26px,3.4vw,40px);border-top:1px solid var(--line)}',
'.lp-stat{padding:16px 14px 0;border-left:1px solid var(--line);min-width:0}',
'.lp-stat:first-child{border-left:0;padding-left:0}',
'.lp .lp-stat b{display:block;font-family:var(--f-title);font-size:clamp(19px,2.2vw,25px);font-weight:600;letter-spacing:-.03em;line-height:1.25}',
'.lp .lp-stat span{display:block;margin-top:3px;font-size:11.4px;color:var(--muted);line-height:1.5}',
'.lp-statsec{padding-top:clamp(20px,2.6vw,30px);padding-bottom:clamp(30px,4.6vw,58px)}',
'.lp-eyebrow{font-family:var(--f-body);font-size:11.4px;font-weight:700;letter-spacing:.16em;',
'  text-transform:uppercase;color:var(--accent);display:block}',
'.lp[data-theme="dark"] .lp-eyebrow,.lp[data-theme="noir"] .lp-eyebrow{color:var(--gold)}',
'.lp-hero__brand{margin-top:18px;font-family:var(--f-title);font-size:clamp(13px,1.5vw,15px);letter-spacing:.3em;',
'  text-transform:uppercase;color:var(--muted)}',
'.lp-h1{font-family:var(--f-title);font-size:var(--hero-size);font-weight:var(--hero-weight);',
'  letter-spacing:var(--hero-track);line-height:var(--hero-lh);margin-top:14px;color:var(--ink);',
'  word-break:keep-all;text-wrap:balance}',
'.lp-hero__lead{margin-top:20px;font-size:clamp(15px,1.5vw,17px);line-height:1.85;color:var(--muted);max-width:34em;text-wrap:pretty;overflow-wrap:break-word}',
'.lp-hero__quote{font-family:var(--f-title);font-size:clamp(20px,2.6vw,29px);line-height:1.62;margin-top:18px;color:var(--ink)}',
'.lp-hero__from{margin-top:12px;font-size:12.4px;color:var(--muted);letter-spacing:.02em}',
'.lp-hero-cta{display:flex;flex-wrap:wrap;gap:9px;margin-top:clamp(24px,3.4vw,34px)}',
'.lp-hero__meta{margin-top:22px;font-size:12.4px;color:var(--muted);display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;line-height:1.6}',
'.lp-hero__meta span{display:inline-flex;align-items:center;gap:5px}',
'.lp-hero__meta i{width:4px;height:4px;border-radius:50%;background:currentColor;opacity:.45;font-style:normal}',
'.lp .lp-heroimg{position:relative;margin:clamp(26px,4vw,44px) calc(50% - 50vw) 0;overflow:hidden;background:var(--soft)}',
'.lp .lp-heroimg img{width:100%;height:clamp(280px,46vw,600px);object-fit:cover;object-position:50% 55%}',
'.lp-photo-tag{position:absolute;left:14px;bottom:12px;padding:4px 10px;border-radius:999px;',
'  background:rgba(18,16,22,.5);color:rgba(255,255,255,.94);font-size:10px;font-weight:700;letter-spacing:.04em;',
'  backdrop-filter:blur(4px)}',

/* ── 섹션 공통 ──────────────────────────────────────────── */
'.lp .lp-sec{padding:clamp(38px,5.4vw,80px) 0;border-top:1px solid var(--line)}',
'.lp .lp-sec:first-of-type{border-top:0}',
'.lp .lp-kicker{display:flex;align-items:center;gap:14px;font-family:var(--f-body);font-size:10.4px;font-weight:700;',
'  letter-spacing:.26em;text-transform:uppercase;color:var(--muted)}',
'.lp .lp-kicker::after{content:"";flex:1;height:1px;background:var(--line)}',
'.lp .lp-h2{font-family:var(--f-title);font-size:var(--h2-size);font-weight:var(--h2-weight);',
'  letter-spacing:var(--h2-track);line-height:1.42;margin-top:16px;color:var(--ink)}',
'.lp .lp-body{margin-top:16px;font-size:15.4px;line-height:1.9;color:var(--muted);white-space:pre-line;max-width:38em}',
'.lp-more{display:flex;align-items:flex-start;gap:9px;margin-top:22px;font-size:13px;color:var(--muted);line-height:1.7}',
'.lp-more svg{margin-top:2px;flex:0 0 auto;opacity:.7}',

/* ── 대표 스토리 ────────────────────────────────────────── */
'.lp .lp-story{display:grid;grid-template-columns:1fr;gap:clamp(18px,2.6vw,30px)}',
'.lp-story__line{font-family:var(--f-title);font-size:clamp(24px,3.4vw,40px);font-weight:var(--hero-weight);',
'  line-height:1.44;letter-spacing:-.028em;color:var(--ink);max-width:20em;text-wrap:balance}',
'.lp-story__body{font-size:15.2px;line-height:1.95;color:var(--muted);white-space:pre-line;max-width:36em}',
'.lp-story__text .lp-story__body+.lp-story__body{margin-top:14px}',
'@media (min-width:900px){.lp .lp-story{grid-template-columns:.92fr 1.08fr;gap:clamp(30px,5vw,72px)}.lp .lp-story__body{margin-top:6px}}',

/* ── 2단 서비스 쇼케이스 ────────────────────────────────── */
'.lp .lp-svc__list{margin-top:clamp(24px,3.4vw,38px);display:grid;gap:clamp(34px,5vw,64px)}',
'.lp-svc__item{display:grid;grid-template-columns:1fr;gap:clamp(18px,2.6vw,32px);align-items:center}',
'.lp-svc__media{position:relative;overflow:hidden;background:var(--soft);aspect-ratio:4/3}',
'.lp-svc__media img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s cubic-bezier(.22,.68,.28,1)}',
'.lp-svc__item:hover .lp-svc__media img{transform:scale(1.03)}',
'.lp-svc__cap{position:absolute;left:10px;bottom:10px;padding:3px 9px;border-radius:999px;background:rgba(18,16,22,.5);',
'  color:rgba(255,255,255,.94);font-size:9.6px;font-weight:700;letter-spacing:.04em}',
'.lp-svc__name{font-family:var(--f-title);font-size:clamp(20px,2.3vw,26px);font-weight:600;letter-spacing:-.025em;line-height:1.36}',
'.lp-svc__price{margin-top:10px;font-family:var(--f-accent);font-size:clamp(20px,2.3vw,26px);font-weight:600;color:var(--accent);letter-spacing:-.015em}',
'.lp-svc__meta{margin-top:8px;font-size:12.6px;color:var(--muted);letter-spacing:.01em;line-height:1.7}',
'.lp-svc__desc{margin-top:16px;font-size:14.6px;line-height:1.9;color:var(--muted);white-space:pre-line}',
'.lp-svc__spec{margin-top:20px;border-top:1px solid var(--ink);border-color:var(--line)}',
'.lp-svc__spec li{border-bottom:1px solid var(--line);padding:11px 0;font-size:13.4px;font-weight:600;',
'  color:var(--ink);display:flex;align-items:flex-start;gap:9px;line-height:1.6}',
'.lp-svc__spec li::before{content:"";width:5px;height:5px;margin-top:8px;flex:0 0 auto;background:var(--accent);border-radius:50%}',
'.lp-svc__tag{display:inline-block;margin-top:14px;padding:4px 10px;border:1px solid var(--line);border-radius:999px;',
'  font-size:10.6px;font-weight:700;letter-spacing:.1em;color:var(--accent);text-transform:uppercase}',
'@media (min-width:820px){',
'  .lp-svc__item{grid-template-columns:1.02fr .98fr;gap:clamp(30px,4.4vw,64px)}',
'  .lp-svc__item:nth-child(even) .lp-svc__media{order:2}',
'  .lp-svc__media{aspect-ratio:5/4}',
'}',

/* ── 숫자 약속 ──────────────────────────────────────────── */
'.lp .lp-promise{padding:clamp(30px,4.6vw,58px) 0;border-top:1px solid var(--line);text-align:center}',
'.lp-promise__line{font-family:var(--f-title);font-size:clamp(21px,3.1vw,34px);font-weight:500;line-height:1.5;',
'  letter-spacing:-.028em;color:var(--ink);max-width:24em;margin:0 auto;text-wrap:balance}',
'.lp-promise__note{margin-top:14px;font-size:13.2px;color:var(--muted);line-height:1.75;max-width:34em;margin-left:auto;margin-right:auto}',
/* 약속 3단계 — 01 · 02 · 03 */
'.lp .lp-ps{display:grid;gap:12px;margin-top:26px}',
'@media (min-width:760px){.lp .lp-ps{grid-template-columns:repeat(3,1fr);gap:16px}}',
'.lp-ps__card{position:relative;padding:22px 20px 20px;border:1px solid var(--line);border-radius:12px;background:var(--card,rgba(255,255,255,.55))}',
'.lp-ps__no{display:inline-block;font-family:var(--f-accent);font-size:11.5px;font-weight:600;letter-spacing:.14em;color:var(--accent)}',
'.lp-ps__t{margin-top:9px;font-family:var(--f-title);font-size:17px;font-weight:600;letter-spacing:-.02em;line-height:1.45}',
'.lp-ps__d{margin-top:7px;font-size:13.2px;line-height:1.75;color:var(--muted)}',

/* ── 옵션 비교 ──────────────────────────────────────────── */
'.lp .lp-opts{margin-top:26px;display:grid;gap:12px}',
'.lp-opt{position:relative;border:1px solid var(--line);background:var(--card);padding:22px 20px;border-radius:var(--radius);display:grid;align-content:start}',
'.lp-opt--pick{border-color:var(--accent);box-shadow:0 10px 30px rgba(20,18,16,.06)}',
'.lp-opt__pick{position:absolute;top:-1px;right:16px;background:var(--accent);color:var(--accent-ink);font-size:10px;',
'  font-weight:800;letter-spacing:.1em;padding:4px 9px;border-radius:0 0 3px 3px}',
'.lp-opt__name{font-family:var(--f-title);font-size:17.5px;font-weight:700;letter-spacing:-.02em}',
'.lp-opt__desc{margin-top:6px;font-size:12.8px;color:var(--muted);line-height:1.7}',
'.lp-opt__list{margin-top:14px;display:grid;gap:7px}',
'.lp-opt__list li{font-size:12.8px;line-height:1.6;color:var(--ink);display:flex;gap:8px;align-items:flex-start}',
'.lp-opt__list li::before{content:"✓";font-size:11px;color:var(--accent);font-weight:800;line-height:1.7}',
'.lp-opt__list li.is-off{color:var(--muted);opacity:.6}',
'.lp-opt__list li.is-off::before{content:"–";color:var(--muted)}',
'.lp-opt__price{margin-top:16px;font-family:var(--f-accent);font-size:18px;font-weight:600;color:var(--accent);letter-spacing:-.01em}',
'@media (min-width:760px){.lp-opts{grid-template-columns:repeat(3,1fr);gap:14px}}',

/* ── 걱정 → 해법 (탭) ───────────────────────────────────── */
'.lp .lp-prb{margin-top:24px;border-top:1px solid var(--ink)}',
'.lp-prb__head{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));border-bottom:1px solid var(--line)}',
'.lp-prb__tab{display:flex;align-items:center;justify-content:center;gap:6px;padding:14px 6px;background:none;border:0;cursor:pointer;',
'  font-family:var(--f-body);font-size:12.4px;font-weight:700;color:var(--muted);letter-spacing:-.01em;line-height:1.4;text-align:center;',
'  border-bottom:2px solid transparent;transition:color .18s,border-color .18s;word-break:keep-all}',
'.lp-prb__tab:hover{color:var(--ink)}',
'.lp-prb__tab.is-on{color:var(--ink);border-bottom-color:var(--accent)}',
'.lp-prb__n{font-family:var(--f-accent);font-size:10.4px;font-weight:700;color:var(--accent);letter-spacing:.08em;flex:0 0 auto}',
'.lp-prb__pane{display:none;padding:26px 0 0}',
'.lp-prb__pane.is-on{display:grid;gap:clamp(20px,3.6vw,44px)}',
'.lp-prb__q{font-family:var(--f-title);font-size:clamp(20px,2.7vw,28px);font-weight:500;line-height:1.5;letter-spacing:-.03em;color:var(--ink);text-wrap:balance}',
'.lp-prb__body{margin-top:10px;font-size:13.8px;line-height:1.85;color:var(--muted);white-space:pre-line;max-width:34em}',
'.lp-prb__fix{margin-top:18px;padding-top:16px;border-top:1px solid var(--line);font-family:var(--f-title);',
'  font-size:clamp(17px,2.1vw,21px);font-weight:600;line-height:1.55;letter-spacing:-.025em;color:var(--accent);white-space:pre-line;max-width:28em}',
'.lp-prb__step{display:grid;grid-template-columns:20px 1fr;column-gap:8px;row-gap:2px;margin-top:2px;font-size:13.2px;line-height:1.7}',
'.lp-prb__left .lp-prb__step:nth-of-type(1){margin-top:16px}',
'.lp-prb__step b{font-family:var(--f-accent);font-size:10.8px;font-weight:700;color:var(--accent);letter-spacing:.06em;padding-top:3px}',
'.lp-prb__step span{font-weight:700;color:var(--ink)}',
'.lp-prb__step em{grid-column:2;font-style:normal;color:var(--muted)}',
'.lp-prb__note{margin-top:16px;font-size:12.2px;line-height:1.8;color:var(--muted);max-width:36em}',
'.lp-prb__ask{border:1px solid var(--line);background:var(--card);border-radius:var(--radius);padding:20px 18px;align-self:start}',
'.lp-prb__ask-t{font-size:10.2px;font-weight:800;letter-spacing:.14em;color:var(--accent);text-transform:uppercase}',
'.lp-prb__ask-q{margin-top:14px;font-family:var(--f-title);font-size:16.4px;font-weight:600;line-height:1.6;letter-spacing:-.02em;white-space:pre-line}',
'.lp-prb__ask-a{margin-top:10px;font-size:12.8px;line-height:1.85;color:var(--muted);white-space:pre-line}',
'@media (min-width:820px){.lp-prb__pane.is-on{grid-template-columns:1.12fr .88fr;align-items:start}}',
'@media (max-width:600px){.lp-prb__head{grid-template-columns:1fr;border-bottom:0}',
'  .lp-prb__tab{justify-content:flex-start;text-align:left;padding:11px 2px;border-bottom:1px solid var(--line)}',
'  .lp-prb__tab.is-on{border-bottom-color:var(--ink)}}',

/* ── 요청 → 반영 전 / 반영 후 ───────────────────────────── */
'.lp .lp-cmp{margin-top:22px;display:grid;gap:10px}',
'.lp-cmp__line{display:grid;gap:5px;max-width:min(100%,560px)}',
'.lp-cmp__line--ask{justify-self:end;justify-items:end}',
'.lp-cmp__who{font-size:10.2px;font-weight:800;letter-spacing:.12em;color:var(--muted);text-transform:uppercase}',
'.lp-cmp__bub{margin:0;padding:13px 16px;border-radius:14px;font-size:13.4px;line-height:1.75;white-space:pre-line}',
'.lp-cmp__bub--ask{background:var(--ink);color:var(--bg);border-bottom-right-radius:3px}',
'.lp-cmp__bub--reply{background:var(--soft);color:var(--ink);border:1px solid var(--line);border-bottom-left-radius:3px}',
'.lp .lp-cmp__pair{display:grid;gap:12px;margin-top:12px}',
'.lp-cmp__card{border:1px solid var(--line);background:var(--card);border-radius:var(--radius);overflow:hidden;display:flex;flex-direction:column}',
'.lp-cmp__card--after{border-color:var(--accent);box-shadow:0 14px 34px rgba(20,18,16,.07)}',
'.lp-cmp__top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 14px;border-bottom:1px solid var(--line);background:var(--soft)}',
'.lp-cmp__badge{font-size:10.2px;font-weight:800;letter-spacing:.12em;color:var(--muted);text-transform:uppercase}',
'.lp-cmp__card--after .lp-cmp__badge{color:var(--accent)}',
'.lp-cmp__tag{font-size:10.6px;letter-spacing:.02em;color:var(--muted)}',
'.lp-cmp__screen{padding:16px 14px 18px;display:grid;gap:12px;align-content:start;flex:1}',
'.lp-cmp__video{position:relative;aspect-ratio:4/3;border-radius:4px;overflow:hidden;display:grid;align-items:center;justify-items:center;',
'  padding:18px 16px 52px;text-align:center;background:linear-gradient(150deg,#E9E5DD,#DCD6CB 60%,#D3CCC0)}',
'.lp-cmp__card--after .lp-cmp__video{background:linear-gradient(150deg,#2A2622,#171513 55%,#3A2C22)}',
'.lp-cmp__hook{margin:0;font-family:var(--f-title);font-size:clamp(15px,1.9vw,19px);font-weight:600;line-height:1.5;letter-spacing:-.02em;color:var(--ink);white-space:pre-line;text-wrap:balance}',
'.lp-cmp__card--after .lp-cmp__hook{color:#F8F6F2}',
'.lp-cmp__sub{position:absolute;left:12px;right:12px;bottom:12px;padding:7px 10px;border-radius:3px;',
'  background:rgba(23,21,19,.72);color:#F8F6F2;font-size:11px;letter-spacing:.01em;line-height:1.5}',
'.lp-cmp__card--before .lp-cmp__sub{background:rgba(23,21,19,.45)}',
'.lp-cmp__lines{display:grid;gap:6px;margin:0;padding:0;list-style:none}',
'.lp-cmp__lines li{display:grid;grid-template-columns:12px 1fr;gap:7px;font-size:12.2px;line-height:1.65;color:var(--muted)}',
'.lp-cmp__lines li::before{content:"·";color:var(--accent);font-weight:800}',
'.lp-cmp__cap{padding:0 14px 14px;font-size:11.6px;line-height:1.7;color:var(--muted)}',
'@media (min-width:760px){.lp-cmp__pair{grid-template-columns:1fr 1fr;gap:16px}}',

/* ── 일정표 ─────────────────────────────────────────────── */
'.lp .lp-tl{margin-top:26px;border-top:1px solid var(--line)}',
'.lp-tl__row{display:grid;grid-template-columns:72px 1fr;gap:16px;padding:16px 0;border-bottom:1px solid var(--line);align-items:baseline}',
'.lp-tl__d{font-family:var(--f-accent);font-size:12.4px;font-weight:600;color:var(--accent);letter-spacing:.02em;line-height:1.5}',
'.lp-tl__t{font-size:15.2px;font-weight:700;letter-spacing:-.02em;line-height:1.5;white-space:pre-line}',
'.lp-tl__dsc{margin-top:4px;font-size:13px;color:var(--muted);line-height:1.75;white-space:pre-line}',
'@media (min-width:760px){.lp-tl__row{grid-template-columns:110px 1fr;gap:24px}}',

/* ── 가격 ───────────────────────────────────────────────── */
'.lp .lp-price{margin-top:24px;border-top:1px solid var(--ink);border-color:var(--ink)}',
'.lp-price__row{display:grid;grid-template-columns:auto 1fr auto;gap:2px 14px;padding:16px 0;border-bottom:1px solid var(--line);align-items:baseline}',
'.lp-price__row:last-child{border-bottom:0}',
'.lp-price__no{font-family:var(--f-accent);font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.04em;padding-top:3px}',
'.lp-price__n{font-size:15.4px;font-weight:700;letter-spacing:-.02em;line-height:1.5}',
'.lp-price__note{grid-column:2 / -1;font-size:12.4px;color:var(--muted);margin-top:3px;line-height:1.6}',
'.lp-price__p{grid-row:1;grid-column:3;font-family:var(--f-accent);font-size:15.6px;font-weight:600;color:var(--ink);white-space:nowrap;letter-spacing:-.01em}',
'.lp-price-note{margin-top:16px;font-size:12.2px;color:var(--muted);line-height:1.75}',

/* ── 후기 ───────────────────────────────────────────────── */
'.lp .lp-review{margin-top:4px;padding:clamp(26px,4vw,44px) 0 0}',
'.lp-quote{margin-top:22px}',
'.lp-quote-mark{font-family:var(--f-title);font-size:44px;line-height:.6;color:var(--accent);opacity:.5;display:block;height:22px}',
'.lp .lp-quote-text{font-family:var(--f-title);font-size:clamp(19px,2.5vw,26px);line-height:1.74;font-weight:400;',
'  letter-spacing:-.022em;color:var(--ink);white-space:pre-line;max-width:26em}',
'.lp-quote-from{margin-top:18px;font-size:12.6px;color:var(--muted);letter-spacing:.03em}',

/* ── FAQ ────────────────────────────────────────────────── */
'.lp .lp-faq{margin-top:22px;border-top:1px solid var(--line)}',
'.lp-faq details{border-bottom:1px solid var(--line)}',
'.lp-faq summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:1fr 16px;gap:16px;align-items:start;',
'  padding:17px 0;font-size:15px;font-weight:600;letter-spacing:-.02em;line-height:1.6;color:var(--ink)}',
'.lp-faq summary::-webkit-details-marker{display:none}',
'.lp-faq summary::after{content:"";width:8px;height:8px;margin-top:8px;justify-self:center;',
'  border-right:1.6px solid var(--muted);border-bottom:1.6px solid var(--muted);transform:rotate(45deg);transition:transform .22s}',
'.lp-faq details[open] summary::after{transform:rotate(-135deg);margin-top:11px}',
'.lp-faq__a{padding:0 30px 18px 0;font-size:13.8px;line-height:1.85;color:var(--muted);white-space:pre-line}',

/* ── 절차 · 사례 ────────────────────────────────────────── */
'.lp .lp-steps{margin-top:20px;display:grid}',
'.lp-step{display:grid;grid-template-columns:32px 1fr;gap:14px;padding:16px 0;border-bottom:1px solid var(--line);align-items:start}',
'.lp-step:last-child{border-bottom:0}',
'.lp-step__no{font-family:var(--f-accent);font-size:11.4px;font-weight:700;color:var(--accent);letter-spacing:.06em;padding-top:4px}',
'.lp-step__body{min-width:0}',
'.lp-step__t{font-size:15.6px;font-weight:700;letter-spacing:-.02em;line-height:1.5}',
'.lp-step__d{margin-top:4px;font-size:13.6px;color:var(--muted);line-height:1.75;white-space:pre-line}',
'.lp-step__ph{grid-column:1/-1;margin:12px 0 0;overflow:hidden;background:var(--soft)}',
'.lp-step__ph img{width:100%;max-height:360px;object-fit:cover}',
'.lp-case{margin-top:18px;padding:16px;border:1px solid var(--line);background:var(--card)}',
'.lp-case__head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px}',
'.lp-case__head b{font-size:16px;font-weight:700;letter-spacing:-.02em}',
'.lp-case__price{font-family:var(--f-accent);font-size:14.6px;font-weight:600;color:var(--accent)}',
'.lp-carcut{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
'.lp-cut{position:relative;border-radius:2px;overflow:hidden;background:var(--soft);aspect-ratio:4/3}',
'.lp-cut img{width:100%;height:100%;object-fit:cover}',
'.lp-cut__label{position:absolute;left:0;right:0;bottom:0;padding:14px 9px 6px;font-size:10.6px;font-weight:700;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.62))}',
'.lp-cut__ex{margin-left:6px;font-size:9.2px;font-weight:800;background:rgba(255,255,255,.9);color:#1B1B22;border-radius:999px;padding:1px 6px}',
'.lp-case__note{margin-top:10px;font-size:12.4px;color:var(--muted);line-height:1.7;white-space:pre-line}',

/* ── 오시는 길 ──────────────────────────────────────────── */
'.lp .lp-info{margin-top:22px;display:grid;gap:0;border-top:1px solid var(--line)}',
'.lp-info-row{display:grid;grid-template-columns:20px 1fr;gap:14px;padding:16px 0;border-bottom:1px solid var(--line);align-items:start}',
'.lp-info-ic{color:var(--accent);padding-top:3px}',
'.lp-info-k{font-size:10.4px;font-weight:700;letter-spacing:.2em;color:var(--muted);text-transform:uppercase}',
'.lp-info-v{margin-top:4px;font-size:15px;font-weight:600;line-height:1.65}',
'.lp-info-n{margin-top:3px;font-size:12.6px;color:var(--muted);line-height:1.7}',
'.lp-info a.lp-info-v{border-bottom:1px solid var(--line)}',

/* ── 마무리 · 푸터 ──────────────────────────────────────── */
'.lp .lp-close{margin:clamp(34px,4.6vw,60px) 0 0;padding:clamp(28px,4vw,48px) clamp(22px,3.4vw,40px);background:var(--ink);color:var(--bg);border-radius:var(--radius)}',
'.lp-close__grid{display:grid;grid-template-columns:1fr;gap:18px;align-items:center}',
'.lp-close-t{font-family:var(--f-title);font-size:clamp(21px,2.8vw,30px);font-weight:500;letter-spacing:-.03em;line-height:1.44}',
'.lp-close-d{margin-top:10px;font-size:13px;opacity:.72;line-height:1.7}',
'.lp-cta2{display:flex;gap:9px;flex-wrap:wrap;margin-top:22px}',
'.lp-close .lp-btn{background:var(--bg);color:var(--ink);border-color:transparent}',
'.lp-close .lp-btn--ghost{background:transparent;color:var(--bg);border-color:rgba(255,255,255,.35)}',
'.lp-close__media{overflow:hidden;background:rgba(255,255,255,.1);aspect-ratio:4/3;position:relative}',
'.lp-close__media img{width:100%;height:100%;object-fit:cover}',
'.lp-close__media figcaption{position:absolute;left:8px;bottom:8px;font-size:9.6px;font-weight:700;background:rgba(20,18,30,.6);color:#fff;padding:3px 8px;border-radius:999px}',
'@media (min-width:760px){.lp-close__grid{grid-template-columns:1.08fr .92fr;gap:28px}}',
'.lp .lp-foot{padding:26px 0 14px;border-top:1px solid var(--line);margin-top:clamp(30px,4vw,50px);color:var(--muted);',
'  font-size:11.8px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;line-height:1.7}',
'.lp-foot b{color:var(--ink);font-weight:700}',
'.lp-foot .made{margin-left:auto;opacity:.66}',

/* ── 버튼 ───────────────────────────────────────────────── */
'.lp .lp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:14px 24px;',
'  border-radius:var(--btn-r);background:var(--accent);color:var(--accent-ink);font-family:var(--f-body);',
'  font-size:14.4px;font-weight:700;letter-spacing:-.01em;border:1px solid transparent;line-height:1.2;',
'  transition:filter .16s,transform .12s,opacity .16s;cursor:pointer}',
'.lp-btn:hover{filter:brightness(1.07)}',
'.lp-btn:active{transform:translateY(1px)}',
'.lp-btn svg{width:15px;height:15px}',
'.lp .lp-btn--ghost{background:transparent;color:var(--ink);border-color:var(--line)}',
'.lp .lp-btn--ghost:hover{background:var(--soft);filter:none}',

/* ── 떠 있는 버튼 ───────────────────────────────────────── */
'.lp .lp-fab{position:fixed;right:20px;bottom:108px;z-index:40;display:flex;flex-direction:column;gap:7px}',
'.lp .lp-fab a,.lp .lp-fab button{display:grid;place-items:center;gap:5px;width:54px;height:54px;',
'  border-radius:2px;border:1px solid var(--line);background:var(--card);color:var(--ink);',
'  font-family:var(--f-body);font-size:9.4px;font-weight:700;letter-spacing:.08em;text-decoration:none;',
'  cursor:pointer;line-height:1;box-shadow:0 6px 18px rgba(16,14,12,.12);transition:transform .14s,box-shadow .14s,background .14s}',
'.lp .lp-fab a:hover,.lp .lp-fab button:hover{transform:translateY(-1px);box-shadow:0 10px 24px rgba(16,14,12,.18)}',
'.lp-fab a:active,.lp-fab button:active{transform:scale(.95)}',
'.lp .lp-fab .lp-fab__k{background:#191919;color:#fff;border-color:#191919;box-shadow:0 8px 20px rgba(0,0,0,.22)}',
'.lp .lp-fab #lpTop{background:var(--card);color:var(--ink);border-color:var(--line)}',
'.lp-fab svg{width:18px;height:18px;display:block}',
'@media (max-width:760px){.lp .lp-fab{right:12px;bottom:96px}.lp .lp-fab a,.lp .lp-fab button{width:48px;height:48px;font-size:9px}}',
'@media print{.lp-fab,.lp-open{display:none!important}}',

/* ── 하단 고정 CTA ──────────────────────────────────────── */
'.lp .lp-bar{position:fixed;left:0;right:0;bottom:0;z-index:30;background:var(--card);border-top:1px solid var(--line);',
'  padding:10px 16px calc(10px + env(safe-area-inset-bottom));box-shadow:0 -8px 28px rgba(0,0,0,.06)}',
'.lp-bar-in{max-width:var(--maxw);margin:0 auto;display:flex;align-items:center;gap:10px}',
'.lp-bar-name{display:none;font-size:12.2px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-left:6px}',
'.lp-bar .lp-btn{flex:1}',
'.lp-bar-tel{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;flex:0 0 auto;',
'  border-radius:999px;border:1px solid var(--line);color:var(--ink)}',
'@media (min-width:760px){',
'  .lp .lp-bar{left:50%;right:auto;transform:translateX(-50%);bottom:18px;width:min(600px,calc(100% - 40px));',
'    border:1px solid var(--line);border-radius:999px;padding:8px 10px;box-shadow:0 12px 36px rgba(0,0,0,.12)}',
'  .lp-bar-name{display:block;max-width:170px}',
'  .lp-bar .lp-btn{flex:0 0 auto;padding:12px 22px}',
'  .lp-bar .lp-bar-cta{margin-left:auto}',
'  .lp-bar-tel{width:42px;height:42px}',
'}',
'@media (max-width:759px){.lp-bar .lp-bar-call,.lp-bar .lp-bar-cta{flex:1 1 0;padding-left:10px;padding-right:10px}}',

/* ═══ 레이아웃별 차이 ═══════════════════════════════════ */

/* ① editorial — 크림·아뜰리에 (필라테스·요가·공방) */
'.lp--editorial{--hero-weight:400;--hero-lh:1.14;--hero-track:-.035em;--h2-weight:500}',
'.lp--editorial .lp-h1{font-weight:400}',
'.lp--editorial .lp-kicker{letter-spacing:.32em}',
'.lp--editorial .lp-sec{padding:clamp(40px,5.6vw,84px) 0}',
'.lp--editorial .lp-story__line{font-weight:400}',
'.lp--editorial .lp-svc__spec{border-top:1px solid var(--ink)}',
'.lp--editorial .lp-price{border-top-color:var(--ink)}',
'.lp--editorial .lp-quote-text{font-style:italic}',
'.lp--editorial .lp-hero{padding:clamp(30px,6vw,76px) 0 clamp(22px,3vw,36px)}',
'.lp[data-theme="atelier"]{--hero-size:clamp(36px,6.4vw,66px);--hero-weight:300;--hero-track:-.02em}',
'.lp[data-theme="atelier"] .lp-h1{letter-spacing:-.01em}',
'.lp[data-theme="atelier"] .lp-eyebrow{letter-spacing:.4em;color:var(--gold)}',
'.lp[data-theme="atelier"] .lp-nav__brand{letter-spacing:.34em}',

/* ② review — 버건디 살롱 (네일·뷰티) */
'.lp--review .lp-hero{background:#3D1520;color:#FCEBEC}',
'.lp--review .lp-hero__brand,.lp--review .lp-eyebrow{color:rgba(252,235,236,.66)}',
'.lp--review .lp-h1,.lp--review .lp-hero__quote{color:#FFF6F7}',
'.lp--review .lp-hero__lead{color:rgba(252,235,236,.8)}',
'.lp--review .lp-hero__meta{color:rgba(252,235,236,.62)}',
'.lp--review .lp-hero .lp-btn{background:#F2A7B6;color:#3D1520}',
'.lp--review .lp-hero .lp-btn--ghost{background:transparent;color:#FCEBEC;border-color:rgba(252,235,236,.36)}',
'.lp--review .lp-hero .lp-btn--ghost:hover{background:rgba(255,255,255,.08)}',
'.lp--review .lp-nav{border-bottom:0}',
'.lp--review .lp-kicker{color:#8C5C69}',
'.lp--review .lp-svc__spec li::before{background:#B9707F}',
'.lp--review .lp-close{background:#3D1520;color:#FCEBEC}',
'.lp--review .lp-close .lp-btn{background:#F2A7B6;color:#3D1520}',

/* ③ checklist — 클린 네이비 (세탁·청소·정비) */
'.lp--checklist .lp-eyebrow{display:inline-block;background:var(--soft);color:#1F5FA8;padding:4px 9px;border-radius:2px;letter-spacing:.1em}',
'.lp--checklist .lp-h1{font-weight:600;letter-spacing:-.035em}',
'.lp--checklist .lp-svc__spec li::before{content:"";background:#2F7A55;width:6px;height:6px}',
'.lp--checklist .lp-sheet{margin-top:22px;border:1.5px solid var(--ink);border-radius:0;overflow:hidden}',
'.lp--checklist .lp-sheet__head{display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--ink);color:#fff;padding:9px 13px;font-size:11px;font-weight:700;letter-spacing:.04em}',
'.lp--checklist .lp-sheet__row{display:grid;grid-template-columns:1fr 56px;gap:10px;align-items:center;padding:12px 13px;border-top:1px solid var(--line);background:var(--card)}',
'.lp--checklist .lp-sheet__row:nth-child(odd){background:#F7FAFF}',
'.lp--checklist .lp-sheet__t{font-size:13.4px;font-weight:700;line-height:1.45;color:var(--ink)}',
'.lp--checklist .lp-sheet__d{margin-top:2px;font-size:11.6px;color:#5A6B80;line-height:1.6}',
'.lp--checklist .lp-sheet__ok{font-size:9.6px;font-weight:800;text-align:center;color:#0E7A52;background:#E6F6EE;border-radius:2px;padding:5px 0}',
'.lp--checklist .lp-close{background:var(--accent);color:#fff}',
'.lp--checklist .lp-close .lp-btn{background:#FFC93C;color:#0E1B2E}',

/* ④ studio — 매거진 블랙 · 누아르 */
'.lp--studio{--hero-weight:600;--hero-lh:1.02;--hero-track:-.02em;--h2-weight:600}',
'.lp--studio .lp-h1{text-transform:uppercase;font-weight:700}',
'.lp--studio .lp-nav__brand{font-size:14px;letter-spacing:.3em}',
'.lp--studio .lp-kicker{letter-spacing:.34em}',
'.lp--studio .lp-svc__media{aspect-ratio:4/3}',
'.lp--studio .lp-svc__spec{border-top-color:rgba(255,255,255,.18)}',
'.lp--studio .lp-svc__spec li::before{background:var(--accent)}',
'.lp--studio .lp-close{background:var(--accent);color:var(--accent-ink)}',
'.lp--studio .lp-close .lp-btn{background:var(--bg);color:var(--ink)}',
'.lp[data-theme="dark"] .lp-price__p{color:var(--accent)}',
'.lp[data-theme="dark"] .lp-quote-mark,.lp[data-theme="noir"] .lp-quote-mark{color:var(--accent);opacity:.7}',
'.lp[data-theme="noir"]{--hero-weight:500;--hero-track:-.005em}',
'.lp[data-theme="noir"] .lp-h1{text-transform:none;font-weight:400}',
'.lp[data-theme="noir"] .lp-eyebrow{color:var(--gold);letter-spacing:.4em}',
'.lp[data-theme="noir"] .lp-kicker{color:var(--gold)}',
'.lp[data-theme="noir"] .lp-svc__price{color:var(--accent)}',

/* ⑤ banner — 웜 에스프레소 (카페·베이커리) */
'.lp--banner .lp-hero{background:#3B2314;color:#FFF6E9}',
'.lp--banner .lp-eyebrow,.lp--banner .lp-hero__brand{color:rgba(255,246,233,.68)}',
'.lp--banner .lp-h1{color:#FFF6E9}',
'.lp--banner .lp-hero__lead{color:rgba(255,246,233,.82)}',
'.lp--banner .lp-hero__meta{color:rgba(255,246,233,.6)}',
'.lp--banner .lp-hero .lp-btn{background:#E7C89A;color:#3B2314}',
'.lp--banner .lp-hero .lp-btn--ghost{background:transparent;color:#FFF6E9;border-color:rgba(255,246,233,.4)}',
'.lp--banner .lp-nav{border-bottom:0}',

/* ⑥ architect — 스톤 그레이 (인테리어·시공) */
'.lp--architect{--hero-weight:300;--hero-lh:1.12;--hero-track:-.04em;--h2-weight:400;--f-title:' + PLEX + '}',
'.lp--architect .lp-h1{font-weight:300}',
'.lp--architect .lp-eyebrow{letter-spacing:.34em;font-size:10.2px;color:var(--muted)}',
'.lp--architect .lp-kicker{letter-spacing:.3em}',
'.lp--architect .lp-nav__brand{letter-spacing:.3em}',
'.lp--architect .lp-svc{--svc-rule:var(--ink)}',
'.lp--architect .lp-svc__spec{border-top:1.5px solid var(--ink)}',
'.lp--architect .lp-price{border-top:1.5px solid var(--ink)}',
'.lp--architect .lp-heroimg img{height:clamp(300px,52vw,660px)}',

/* ⑦ clinical — 세이지 민트 (병원·의원) */
'.lp--clinical{--hero-weight:400;--hero-track:-.025em}',
'.lp--clinical .lp-hero{text-align:center}',
'.lp--clinical .lp-hero-cta,.lp--clinical .lp-hero__meta{justify-content:center}',
'.lp--clinical .lp-hero__lead{margin-left:auto;margin-right:auto}',
'.lp--clinical .lp-h1{font-weight:400}',
'.lp--clinical .lp-svc__item{background:transparent}',
'.lp--clinical .lp-svc__media{border-radius:20px}',
'.lp--clinical .lp-close{border-radius:24px}',

/* ⑧ firm — 네이비 & 골드 (법률·전문직) */
'.lp--firm .lp-hero{background:#16203A;color:#F6EFDD}',
'.lp--firm .lp-eyebrow{color:#C9A44C;letter-spacing:.32em}',
'.lp--firm .lp-hero__brand,.lp--firm .lp-hero__lead,.lp--firm .lp-hero__meta{color:rgba(246,239,221,.74)}',
'.lp--firm .lp-h1{color:#F6EFDD}',
'.lp--firm .lp-hero .lp-btn{background:#C9A44C;color:#16203A}',
'.lp--firm .lp-hero .lp-btn--ghost{background:transparent;color:#F6EFDD;border-color:rgba(201,164,76,.5)}',
'.lp--firm .lp-nav{border-bottom:0}',
'.lp--firm .lp-kicker{color:var(--gold)}',
'.lp--firm .lp-svc__spec{border-top:1px solid var(--gold)}',
'.lp--firm .lp-svc__spec li::before{background:var(--gold)}',
'.lp--firm .lp-close{background:#16203A;color:#F6EFDD}',
'.lp--firm .lp-close .lp-btn{background:#C9A44C;color:#16203A}',

/* ⑨ tech — 테크 블루 다크 (중고차·수출·장비) */
'.lp--tech{--hero-weight:600;--hero-track:-.045em;--f-accent:' + MONO + '}',
'.lp--tech .lp-h1{font-weight:700;line-height:1.08}',
'.lp--tech .lp-eyebrow{font-family:' + MONO + ';letter-spacing:.2em;font-size:10.4px}',
'.lp--tech .lp-kicker{letter-spacing:.24em}',
'.lp--tech .lp-price__p,.lp--tech .lp-svc__price,.lp--tech .lp-opt__price{font-family:' + MONO + '}',
'.lp--tech .lp-price__p{color:var(--accent)}',
'.lp--tech .lp-svc__price{color:var(--accent)}',
'.lp--tech .lp-nav__brand{font-family:' + MONO + ';letter-spacing:.18em}',
'.lp--tech .lp-svc__spec li::before{background:var(--accent);border-radius:1px}',
'.lp--tech .lp-close{background:linear-gradient(150deg,#0F1E36,#12325A);color:#EAF2FF;border:1px solid rgba(76,155,255,.3)}',
'.lp--tech .lp-close .lp-btn{background:var(--accent);color:var(--accent-ink)}',
'.lp[data-theme="exportcar"]{background-image:linear-gradient(rgba(76,155,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(76,155,255,.05) 1px,transparent 1px);background-size:52px 52px}',

/* ⑩ botanical — 소프트 피치 (꽃집·플라워) */
'.lp--botanical{--hero-weight:400;--hero-track:-.02em}',
'.lp--botanical .lp-hero{text-align:center}',
'.lp--botanical .lp-hero-cta,.lp--botanical .lp-hero__meta{justify-content:center}',
'.lp--botanical .lp-hero__lead{margin-left:auto;margin-right:auto}',
'.lp--botanical .lp-eyebrow{letter-spacing:.3em}',
'.lp--botanical .lp-svc__media{border-radius:180px 180px 4px 4px}',
'.lp--botanical .lp-close{border-radius:28px}',

/* ⑪ still — 내추럴 샌드 · 세이지 (펜션·숙소·웰니스) */
'.lp--still{--hero-weight:400;--hero-track:.005em;--h2-weight:400}',
'.lp--still .lp-hero{text-align:center}',
'.lp--still .lp-hero-cta,.lp--still .lp-hero__meta{justify-content:center}',
'.lp--still .lp-hero__lead{margin-left:auto;margin-right:auto}',
'.lp--still .lp-eyebrow{letter-spacing:.4em;font-size:10.2px}',
'.lp--still .lp-kicker{letter-spacing:.36em;justify-content:center}',
'.lp--still .lp-kicker::after{display:none}',
'.lp--still .lp-h2,.lp--still .lp-body{text-align:center;margin-left:auto;margin-right:auto}',
'.lp--still .lp-story__line{text-align:center;margin:0 auto}',
'.lp--still .lp-story__body{text-align:center;margin:0 auto}',
'.lp--still .lp-svc__media{border-radius:2px}',
'.lp--still .lp-close{background:transparent;color:var(--ink);border:1px solid var(--ink);text-align:center}',
'.lp--still .lp-close .lp-btn{background:var(--ink);color:var(--bg)}',
'.lp--still .lp-close .lp-btn--ghost{background:transparent;color:var(--ink);border-color:var(--ink)}',
'.lp--still .lp-heroimg img{height:clamp(300px,50vw,640px)}',
'.lp[data-theme="sage"] .lp-svc__media{border-radius:6px}',

/* ⑫ agency — 바이올렛 (교육·클래스) */
'.lp--agency{--hero-weight:700;--hero-track:-.04em;--h2-weight:700}',
'.lp--agency .lp-hero{background:linear-gradient(140deg,#5B4BE0 0%,#7A66F0 52%,#A98CFF 100%);color:#fff}',
'.lp--agency .lp-eyebrow,.lp--agency .lp-hero__brand,.lp--agency .lp-hero__lead,.lp--agency .lp-hero__meta{color:rgba(255,255,255,.86)}',
'.lp--agency .lp-h1{color:#fff}',
'.lp--agency .lp-hero .lp-btn{background:#fff;color:#4B3BC4}',
'.lp--agency .lp-hero .lp-btn--ghost{background:rgba(255,255,255,.14);color:#fff;border-color:rgba(255,255,255,.4)}',
'.lp--agency .lp-nav{border-bottom:0}',
'.lp--agency .lp-opt{border-radius:16px}',
'.lp--agency .lp-close{background:linear-gradient(140deg,#5B4BE0,#9B7BFF);color:#fff}',
'.lp--agency .lp-close .lp-btn{background:#fff;color:#4B3BC4}',

'/* ── 자동 주입되는 예상 금액 계산기(landing-samples) 톤 맞추기 ── */',
'.lp .lp-est{border:0;border-top:1px solid var(--ink);border-radius:0;background:transparent}',
'.lp .lp-est__head{padding:16px 0 14px;border-bottom:1px solid var(--line)}',
'.lp .lp-est__head b{font-family:var(--f-title);font-size:16px;font-weight:600;letter-spacing:-.02em}',
'.lp .lp-est__grp{padding:12px 0 2px}',
'.lp .lp-est__row{padding:11px 0}',
'.lp .lp-est__sum{background:transparent;border-top:1px solid var(--ink);padding:16px 0}',
'.lp .lp-est__sum b{font-family:var(--f-accent);font-size:23px;font-weight:600}',
'.lp .lp-est__note{padding:8px 0 0}',
'.lp .lp-est__row input{border-radius:2px}',

/* ── 히어로 3그룹(모던) / split ─────────────────────────── */
'.lp .lp-hero__in{display:grid;grid-template-columns:1fr;gap:0}',
'.lp .lp-hero__side{display:block}',
'.lp .lp-hero__foot{display:block}',
'.lp .lp-hero--split .lp-hero__in{gap:0}',
'@media \u0028min-width:900px\u0029{',
'  .lp .lp-hero--split .lp-hero__in{grid-template-columns:1.18fr .82fr;column-gap:clamp(28px,5vw,72px);align-items:end}',
'  .lp .lp-hero--split .lp-hero__main{grid-column:1;grid-row:1}',
'  .lp .lp-hero--split .lp-hero__side{grid-column:2;grid-row:1;align-self:end;padding-bottom:6px}',
'  .lp .lp-hero--split .lp-hero__side .lp-hero__lead{margin-top:0;font-size:13.6px;line-height:1.85;color:var(--muted);text-wrap:pretty}',
'  .lp .lp-hero--split .lp-hero__side .lp-hero__meta{margin-top:14px;flex-direction:column;align-items:flex-start;gap:5px;font-size:12px}',
'  .lp .lp-hero--split .lp-hero__side .lp-hero__meta i{display:none}',
'  .lp .lp-hero--split .lp-hero__foot{grid-column:1/-1;grid-row:2;margin-top:clamp(22px,3vw,34px);display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px}',
'  .lp .lp-hero--split .lp-hero__foot .lp-hero-cta{margin-top:0}',
'  .lp .lp-hero--split .lp-hero__foot .lp-poster__chips{margin-top:0}',
'}',

/* ── 옵션 카드 — 포함 / 고객 준비 ───────────────────────── */
'.lp .lp-opt__price{margin-top:8px;margin-bottom:4px}',
'.lp .lp-opt__grp{margin-top:14px}',
'.lp .lp-opt__gt{font-size:10.2px;font-weight:800;letter-spacing:.14em;color:var(--muted);text-transform:uppercase;margin-bottom:7px}',
'.lp .lp-opt__list{gap:6px}',
'.lp .lp-opt__list li{font-size:12.7px;color:var(--ink);display:grid;grid-template-columns:14px 1fr;gap:8px;align-items:start;line-height:1.6}',
'.lp .lp-opt__list li::before{content:"\\2713";font-size:11px;color:var(--accent);font-weight:800;line-height:1.6}',
'.lp .lp-opt__list--no li{color:var(--muted)}',
'.lp .lp-opt__list--no li::before{content:"\\25A1";color:var(--muted);font-size:12px}',

/* ── 탭 선택 카드 ───────────────────────────────────────── */
'.lp .lp-tabs{margin-top:26px;border-top:1px solid var(--ink)}',
'.lp .lp-tabs__head{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));border-bottom:1px solid var(--line)}',
'.lp .lp-tab{appearance:none;background:transparent;border:0;border-right:1px solid var(--line);padding:14px 10px 13px;text-align:left;cursor:pointer;font-family:inherit;color:var(--muted);transition:background .16s,color .16s}',
'.lp .lp-tab:last-child{border-right:0}',
'.lp .lp-tab__n{display:block;font-size:14px;font-weight:700;letter-spacing:-.02em}',
'.lp .lp-tab__s{display:block;margin-top:3px;font-size:11.2px;line-height:1.5;opacity:.8;word-break:keep-all}',
'.lp .lp-tab.is-on{background:var(--accent);color:var(--accent-ink)}',
'.lp .lp-pane{display:none;grid-template-columns:1fr;gap:0}',
'.lp .lp-pane.is-on{display:grid}',
'.lp .lp-pane__media{position:relative;overflow:hidden;background:var(--soft);aspect-ratio:4/3;margin-top:0}',
'.lp .lp-pane__media img{width:100%;height:100%;object-fit:cover}',
'.lp .lp-pane__media figcaption{position:absolute;left:10px;bottom:10px;padding:3px 9px;border-radius:2px;background:rgba(18,16,22,.55);color:#fff;font-size:9.6px;font-weight:700}',
'.lp .lp-pane__body{padding:18px 0 0}',
'.lp .lp-pane__name{font-family:var(--f-title);font-size:18px;font-weight:700;letter-spacing:-.02em}',
'.lp .lp-pane__rows{margin-top:12px;border-top:1px solid var(--line)}',
'.lp .lp-pane__row{display:grid;grid-template-columns:88px 1fr;gap:12px;padding:10px 0;border-bottom:1px solid var(--line);align-items:baseline}',
'.lp .lp-pane__k{font-size:11.6px;font-weight:700;color:var(--muted);letter-spacing:.02em}',
'.lp .lp-pane__v{font-size:13.6px;font-weight:600;color:var(--ink);line-height:1.6;white-space:pre-line}',
'.lp .lp-pane__note{margin-top:12px;font-size:12.4px;color:var(--muted);line-height:1.75;white-space:pre-line}',
'.lp .lp-pane__btn{margin-top:16px;width:100%}',
'@media \u0028min-width:820px\u0029{',
'  .lp .lp-pane{grid-template-columns:1fr 1fr;gap:clamp(24px,3.4vw,44px);align-items:start}',
'  .lp .lp-pane__media{aspect-ratio:5/4}',
'  .lp .lp-pane__body{padding-top:4px}',
'  .lp .lp-pane__btn{width:auto;float:right;margin-top:14px}',
'}',

/* ── 일정표 2단(표 + 사진) ──────────────────────────────── */
'.lp .lp-tl2{display:grid;grid-template-columns:1fr;gap:clamp(20px,3vw,40px);margin-top:24px;align-items:start}',
'.lp .lp-tl2 .lp-tl{margin-top:0}',
'.lp .lp-tl__row{grid-template-columns:70px 1fr}',
'.lp .lp-tl__w{grid-column:2;font-size:11px;font-weight:800;color:var(--accent);letter-spacing:.04em;margin-top:4px}',
'.lp .lp-tl__media{position:relative;overflow:hidden;background:var(--soft);aspect-ratio:4/3;position:sticky;top:20px}',
'.lp .lp-tl__media img{width:100%;height:100%;object-fit:cover}',
'.lp .lp-tl__media figcaption{position:absolute;left:10px;bottom:10px;padding:3px 9px;border-radius:2px;background:rgba(18,16,22,.55);color:#fff;font-size:9.6px;font-weight:700}',
'@media \u0028min-width:820px\u0029{',
'  .lp .lp-tl2{grid-template-columns:1.15fr .85fr}',
'  .lp .lp-tl__row{grid-template-columns:78px 1fr 58px;align-items:start}',
'  .lp .lp-tl__w{grid-column:3;text-align:right;margin-top:3px;font-size:11.4px}',
'}',

/* ── 후기 2단(사진 + 인용) ──────────────────────────────── */
'.lp .lp-review__grid{display:grid;grid-template-columns:1fr;gap:clamp(18px,2.6vw,34px);margin-top:22px;align-items:center}',
'.lp .lp-review__media{position:relative;overflow:hidden;background:var(--soft);aspect-ratio:4/3}',
'.lp .lp-review__media img{width:100%;height:100%;object-fit:cover}',
'.lp .lp-review__media figcaption{position:absolute;left:10px;bottom:10px;padding:3px 9px;border-radius:2px;background:rgba(18,16,22,.55);color:#fff;font-size:9.6px;font-weight:700}',
'.lp .lp-review__grid .lp-quote{margin-top:0}',
'.lp .lp-review__grid .lp-quote-text{font-size:clamp(18px,2.2vw,24px);line-height:1.7}',
'@media \u0028min-width:820px\u0029{',
'  .lp .lp-review__grid{grid-template-columns:.82fr 1.18fr;gap:clamp(26px,4vw,56px)}',
'}',

/* ── 문의 밴드 (풀블리드 포인트 컬러) ───────────────────── */
'.lp .lp-close{margin:clamp(38px,5vw,70px) calc(50% - 50vw) 0;padding:0;border:0;border-radius:0;background:var(--accent);color:var(--accent-ink)}',
'.lp .lp-close__in{max-width:var(--maxw);margin:0 auto;padding:clamp(34px,4.6vw,60px) var(--pad-x);display:grid;grid-template-columns:1fr;gap:clamp(24px,3vw,44px)}',
'.lp .lp-close__kick{font-size:10.4px;font-weight:700;letter-spacing:.26em;text-transform:uppercase;opacity:.65}',
'.lp .lp-close-t{margin-top:14px;font-family:var(--f-title);font-size:clamp(22px,3.1vw,34px);font-weight:500;letter-spacing:-.03em;line-height:1.4;color:inherit}',
'.lp .lp-close__tel{margin-top:16px;font-family:var(--f-accent);font-size:clamp(19px,2.6vw,26px);font-weight:600;letter-spacing:-.01em;opacity:.95}',
'.lp .lp-close__tel a{color:inherit}',
'.lp .lp-close .lp-cta2{margin-top:22px}',
'.lp .lp-close .lp-btn{background:var(--accent-ink);color:var(--accent);border-color:transparent}',
'.lp .lp-close .lp-btn--ghost{background:transparent;color:var(--accent-ink);border-color:rgba(255,255,255,.45)}',
'.lp .lp-close__right{border-top:1px solid rgba(255,255,255,.24)}',
'.lp .lp-close__row{display:grid;grid-template-columns:84px 1fr;gap:12px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.16);align-items:baseline}',
'.lp .lp-close__row span{font-size:11px;font-weight:700;letter-spacing:.04em;opacity:.62}',
'.lp .lp-close__row b{font-size:13.2px;font-weight:600;line-height:1.65;opacity:.95}',
'@media \u0028min-width:820px\u0029{',
'  .lp .lp-close__in{grid-template-columns:1.1fr .9fr;gap:clamp(30px,5vw,72px);align-items:center}',
'  .lp .lp-close__right{border-top:1px solid rgba(255,255,255,.24)}',
'}',
'.lp .lp-close__row span,.lp .lp-close__row b{color:inherit}',

/* ── 좁은 화면 ─────────────────────────────────────────── */
'@media (max-width:560px){',
'  .lp{--pad-x:20px;--hero-size:clamp(30px,8.6vw,38px);--h2-size:24px}',
'  body.lp{font-size:15.4px;padding-bottom:96px}',
'  .lp .lp-open{font-size:10px;padding:7px 32px;line-height:1.5}',
'  .lp .lp-open__note{display:none}',
'  .lp .lp-open__in{white-space:normal;display:block;overflow:visible;text-overflow:clip}',
'  .lp .lp-hero{padding:26px 0 20px}',
'  .lp-hero__lead{font-size:14.8px}',
'  .lp .lp-heroimg{margin-top:22px}',
'  .lp .lp-heroimg img{height:clamp(240px,62vw,340px)}',
'  .lp .lp-sec{padding:34px 0}',
'  .lp-tl__row{grid-template-columns:64px 1fr;gap:12px}',
'  .lp-btn{padding:13px 18px;font-size:14px}',
'  .lp-close{padding:26px 20px}',
'  .lp-foot{font-size:11px}',
'}',
'@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}',

/* ═══ v4 · 글과 사진을 한 덩어리로 (2026-12-04) ══════════════════
   ① 에디토리얼: 대표 사진 위에 배경색 그라데이션 스크림을 깔고
      헤드라인·칩·CTA를 같은 화면 안에 올립니다.
   ② 모던: 헤드카피 아래로 풀블리드 사진을 붙이고, 사진 위 얇은 배지와
      다음 섹션(스토리) 카드가 사진 아래로 살짝 겹치게 합니다. */

/* — 스크림 색: 밝은 테마는 배경색, 어두운·브랜드 밴드 테마는 그 색 */
'.lp{--scrim:251,247,241}',
'.lp[data-theme="cream"]{--scrim:251,247,241}',
'.lp[data-theme="rose"]{--scrim:61,21,32}',
'.lp[data-theme="clean"]{--scrim:255,255,255}',
'.lp[data-theme="dark"]{--scrim:13,13,17}',
'.lp[data-theme="cafe"]{--scrim:59,35,20}',
'.lp[data-theme="interior"]{--scrim:243,242,239}',
'.lp[data-theme="clinic"]{--scrim:245,249,245}',
'.lp[data-theme="lawyer"]{--scrim:22,32,58}',
'.lp[data-theme="exportcar"]{--scrim:7,12,21}',
'.lp[data-theme="flower"]{--scrim:255,247,242}',
'.lp[data-theme="stay"]{--scrim:247,242,231}',
'.lp[data-theme="academy"]{--scrim:91,75,224}',
'.lp[data-theme="atelier"]{--scrim:252,250,246}',
'.lp[data-theme="noir"]{--scrim:11,11,14}',
'.lp[data-theme="sage"]{--scrim:247,248,245}',

/* — 히어로 틀 — */
'.lp .lp-hero--art{position:relative;display:flex;flex-direction:column;justify-content:flex-end;',
'  margin:0;width:100%;padding:0;min-height:clamp(480px,74vh,660px);overflow:hidden;',
'  background:var(--bg);isolation:isolate;--hero-fg:var(--ink);--hero-fg-soft:var(--muted);',
'  --hero-chip-bd:var(--line);--hero-chip-bg:transparent}',
/* 브랜드 밴드 테마는 사진 위에서도 밝은 글자로 */
'.lp--review .lp-hero--art,.lp--banner .lp-hero--art,.lp--firm .lp-hero--art{',
'  --hero-fg:#FFF6F7;--hero-fg-soft:rgba(255,246,247,.82);--hero-chip-bd:rgba(255,246,247,.34);--hero-chip-bg:rgba(255,255,255,.10)}',
/* 밴드 테마의 바탕색은 사진이 늦게 떠도 밝은 글자가 읽히도록 진하게 유지 */
'.lp--review .lp-hero--art{background:#3D1520}',
'.lp--banner .lp-hero--art{background:#3B2314}',
'.lp--firm .lp-hero--art{background:#16203A}',
'.lp .lp-hero--art .lp-h1{color:var(--hero-fg)}',
'.lp .lp-hero--art .lp-eyebrow{color:var(--hero-fg-soft)}',
'.lp .lp-hero--art .lp-hero__lead,.lp .lp-hero--art .lp-hero__meta,.lp .lp-hero--art .lp-hero__from{color:var(--hero-fg-soft)}',
'.lp .lp-hero--art .lp-hero__quote{color:var(--hero-fg);font-size:clamp(19px,2.1vw,25px);line-height:1.6;margin-top:12px}',
'.lp .lp-hero--art .lp-poster__chip{color:var(--hero-fg-soft);border-color:var(--hero-chip-bd);background:var(--hero-chip-bg)}',
'.lp .lp-hero--art .lp-btn--ghost{color:var(--hero-fg);border-color:var(--hero-chip-bd);background:var(--hero-chip-bg)}',
'.lp .lp-hero--art .lp-hero__in{position:relative;z-index:3;display:block;width:100%;',
'  max-width:var(--maxw);margin:0 auto;padding:clamp(40px,6vw,72px) var(--pad-x) clamp(26px,3.6vw,44px)}',
'.lp .lp-hero--art .lp-heroimg{position:absolute;inset:0;z-index:0;margin:0;width:100%;height:100%;background:var(--soft);border-radius:0;overflow:hidden}',
'.lp .lp-hero--art .lp-heroimg img{width:100%;height:100%;object-fit:cover;object-position:50% 42%}',
'.lp .lp-hero--art .lp-hero__scrim{position:absolute;inset:0;z-index:1;pointer-events:none;',
'  background:linear-gradient(180deg,rgba(var(--scrim),0) 0%,rgba(var(--scrim),.04) 10%,',
'  rgba(var(--scrim),.46) 30%,rgba(var(--scrim),.76) 44%,rgba(var(--scrim),.92) 58%,rgba(var(--scrim),1) 74%,var(--bg) 100%)}',
'.lp .lp-hero--art .lp-photo-tag{left:auto;right:clamp(14px,3vw,28px);top:clamp(14px,2.4vw,22px);bottom:auto}',
'.lp .lp-hero--art .lp-h1{margin-top:12px}',
'.lp .lp-hero--art .lp-hero__foot{margin-top:clamp(20px,2.6vw,30px)}',
'.lp .lp-hero--art:not(.lp-hero--split) .lp-hero__side{margin-top:16px}',
'.lp .lp-hero--art .lp-poster__chips{margin-top:0}',

/* — 모던: 카피 아래로 사진을 붙입니다 — */
'.lp .lp-hero--split.lp-hero--art{justify-content:flex-start;min-height:0;overflow:visible;background:var(--bg)}',
'.lp.lp--agency .lp-hero--split.lp-hero--art{background:linear-gradient(140deg,#5B4BE0 0%,#7A66F0 52%,#A98CFF 100%)}',
'.lp .lp-hero--split.lp-hero--art .lp-hero__in{order:1;max-width:var(--maxw);',
'  padding:clamp(26px,4.2vw,52px) var(--pad-x) clamp(20px,2.6vw,30px)}',
'.lp .lp-hero--split.lp-hero--art .lp-heroimg{position:relative;inset:auto;order:2;height:clamp(300px,44vw,540px);',
'  margin:0;width:100%;background:var(--soft);border-radius:0}',
'.lp .lp-hero--split.lp-hero--art .lp-heroimg img{object-position:50% 52%}',
'.lp .lp-hero--split.lp-hero--art .lp-hero__scrim{display:none}',
'.lp .lp-hero__badge{position:absolute;left:clamp(14px,3vw,34px);right:auto;bottom:clamp(14px,2.6vw,28px);z-index:4;',
'  display:inline-flex;align-items:center;gap:6px;padding:8px 15px;border-radius:999px;',
'  background:rgba(255,255,255,.94);color:#111318;font-family:var(--f-body);font-size:11.6px;font-weight:700;',
'  letter-spacing:0;line-height:1.3;box-shadow:0 6px 20px rgba(12,14,24,.18);backdrop-filter:blur(6px)}',

/* — 모던: 다음 섹션 카드가 사진 아래로 살짝 겹칩니다 — */
'.lp.lp--checklist .lp-story,.lp.lp--architect .lp-story,.lp.lp--tech .lp-story,.lp.lp--agency .lp-story{',
'  background:var(--card);border:1px solid var(--line);border-radius:var(--radius);',
'  margin-top:calc(-1 * clamp(30px,4.6vw,58px));padding:clamp(24px,3.4vw,40px) clamp(20px,3.2vw,36px);',
'  position:relative;z-index:5;box-shadow:0 20px 54px rgba(16,18,28,.12)}',
'.lp.lp--tech .lp-story{box-shadow:0 22px 60px rgba(0,0,0,.55);border-color:rgba(76,155,255,.24)}',

/* — 히어로 아래 첫 섹션은 여백을 살짝 줄여 이어지게 — */
'.lp .lp-hero--art+.lp-story{padding-top:clamp(30px,4.4vw,62px)}',
'.lp .lp-hero--split.lp-hero--art+.lp-story{padding-top:clamp(46px,5.6vw,72px)}',

/* — 2단 쇼케이스·후기: 사진과 글의 높이·간격을 맞춤 — */
'@media (min-width:820px){',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__in{display:grid;grid-template-columns:1.12fr .88fr;',
'    column-gap:clamp(24px,4vw,64px);align-items:end}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__main{grid-column:1;grid-row:1}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__side{grid-column:2;grid-row:1;align-self:end;padding-bottom:4px}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__side .lp-hero__lead{margin-top:0}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__side .lp-hero__meta{margin-top:12px;flex-direction:column;align-items:flex-start;gap:4px;font-size:12px}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__side .lp-hero__meta i{display:none}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__foot{grid-column:1/-1;grid-row:2;margin-top:clamp(16px,2vw,24px);',
'    display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__foot .lp-hero-cta,.lp .lp-hero--split.lp-hero--art .lp-hero__foot .lp-poster__chips{margin-top:0}',
'  .lp .lp-svc__item{grid-template-columns:1.04fr .96fr;gap:clamp(22px,3.2vw,48px);align-items:stretch}',
'  .lp .lp-svc__media{height:100%;min-height:clamp(260px,26vw,380px);aspect-ratio:auto}',
'  .lp .lp-svc__body{display:flex;flex-direction:column;justify-content:center;padding:clamp(6px,1.2vw,20px) 0}',
'  .lp .lp-review__grid{align-items:stretch}',
'  .lp .lp-review__media{height:100%;min-height:clamp(230px,24vw,330px);aspect-ratio:auto}',
'  .lp .lp-review__grid .lp-quote{display:flex;flex-direction:column;justify-content:center}',
'}',
/* — 모던: 넓은 화면에서는 사진이 글 옆에 붙어 한 화면에 함께 보입니다 — */
'@media (min-width:960px){',
'  .lp .lp-hero--split.lp-hero--art{display:grid;grid-template-columns:minmax(0,1.06fr) minmax(0,.94fr);align-items:stretch}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__in{grid-column:1;grid-row:1;display:grid;',
'    grid-template-columns:minmax(0,1.26fr) minmax(0,.74fr);column-gap:clamp(18px,2.4vw,40px);align-items:end;',
'    align-self:center;max-width:none;margin:0;padding:clamp(34px,3.8vw,64px) clamp(30px,3.6vw,56px) clamp(30px,3.4vw,50px) var(--pad-x)}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__main{grid-column:1;grid-row:1}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__side{grid-column:2;grid-row:1;align-self:end;padding-bottom:2px;max-width:32em}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__side .lp-hero__lead{margin-top:0;font-size:14.6px;line-height:1.78;word-break:keep-all}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__side .lp-hero__meta{margin-top:12px;flex-direction:column;align-items:flex-start;gap:4px;font-size:12px}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__side .lp-hero__meta i{display:none}',
'  .lp .lp-hero--split.lp-hero--art .lp-h1{font-size:clamp(27px,2.8vw,42px);line-height:1.2}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__foot{grid-column:1/-1;grid-row:2;margin-top:clamp(18px,2.2vw,28px);display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__foot .lp-hero-cta,.lp .lp-hero--split.lp-hero--art .lp-hero__foot .lp-poster__chips{margin-top:0}',
'  .lp .lp-hero--split.lp-hero--art .lp-heroimg{grid-column:2;grid-row:1;position:relative;inset:auto;order:0;width:100%;height:auto;',
'    min-height:clamp(460px,44vw,600px);margin:0;background:var(--soft)}',
'  .lp .lp-hero--split.lp-hero--art .lp-heroimg img{height:100%;width:100%;object-position:50% 50%}',
'  .lp .lp-hero--split.lp-hero--art .lp-hero__badge{display:none}',
'  .lp .lp-hero--split.lp-hero--art+.lp-story{margin-top:clamp(18px,2.6vw,36px)}',
'}',
'@media (max-width:819px){',
'  .lp .lp-svc__list{gap:clamp(26px,7vw,34px)}',
'  .lp .lp-svc__item{gap:13px}',
'  .lp .lp-svc__body{padding:0 2px}',
'  .lp .lp-svc__desc{margin-top:12px}',
'  .lp .lp-review__grid{gap:14px;margin-top:18px}',
'}',
'@media (max-width:719px){',
'  .lp .lp-hero--art{min-height:min(86vh,660px)}',
'  .lp .lp-hero--art .lp-hero__in{padding:clamp(34px,9vw,52px) var(--pad-x) 26px}',
'  .lp .lp-hero--art .lp-hero__foot{margin-top:18px}',
'  .lp .lp-hero--split.lp-hero--art .lp-heroimg{height:clamp(240px,58vw,320px)}',
'  .lp.lp--checklist .lp-story,.lp.lp--architect .lp-story,.lp.lp--tech .lp-story,.lp.lp--agency .lp-story{margin-top:-24px;padding:20px 16px}',
'}',
/* ═══ 영업형(sales) — 웜 아이보리 명조 + 딥 블랙 납품·보증 카드 ═══
   sales.html 의 톤을 샘플 페이지에 옮긴 모드입니다. page_data 에 sales:true
   를 넣은 시안에만 붙고, 나머지 시안의 테마 규칙은 그대로 둡니다. */
'.lp.lp--sales[data-theme]{--bg:#F8F6F2;--card:#FFFFFF;--soft:#F2ECE3;--ink:#171513;--ink-2:#2E2A26;--muted:#6F675C;',
'  --line:rgba(23,21,19,.13);--accent:#B6825E;--accent-ink:#171513;--gold:#B6825E;--gold-2:#9E6B47;--scrim:248,246,242;',
'  --radius:14px;--btn-r:999px;--f-title:' + NSERIF + ';--f-body:' + P + ';--f-accent:' + CORM + ';',
'  --hero-size:clamp(33px,5.9vw,60px);--hero-weight:400;--hero-track:-.045em;--hero-lh:1.22;',
'  --h2-size:clamp(25px,4vw,40px);--h2-weight:400;--h2-track:-.035em;background-image:none}',
'.lp.lp--sales .lp-nav__brand{font-family:var(--f-title);font-size:15.5px;font-weight:500;letter-spacing:.02em;text-transform:none}',
'.lp.lp--sales .lp-nav__cta{border-bottom-color:rgba(23,21,19,.45);font-weight:750}',
/* 영업형은 밝은 바탕이 기본 — 어두운 테마의 밝은 글자색이 새지 않게
   (body 의 color 를 물려받는 네비·링크가 흰색으로 뜨는 것을 막습니다) */
'.lp.lp--sales{color:var(--ink)}',
'@media (max-width:719px){.lp.lp--sales .lp-nav__brand{font-size:13.6px;letter-spacing:.01em}}',
'.lp.lp--sales .lp-eyebrow{color:var(--gold-2);font-size:10.6px;font-weight:800;letter-spacing:.22em}',
'.lp.lp--sales .lp-kicker{color:var(--gold-2);font-size:10.4px;font-weight:800;letter-spacing:.24em}',
'.lp.lp--sales .lp-kicker::after{background:var(--line)}',
'.lp.lp--sales .lp-h1,.lp.lp--sales .lp-h2,.lp.lp--sales .lp-story__line,',
'.lp.lp--sales .lp-prb__q,.lp.lp--sales .lp-prb__fix,.lp.lp--sales .lp-close-t{font-weight:400}',
'.lp.lp--sales .lp-h1 .lp-hl,.lp.lp--sales .lp-h1 em{font-style:normal}',
'.lp.lp--sales .lp-hero__lead{font-size:clamp(14.5px,1.6vw,16.5px);line-height:1.9;color:var(--muted)}',
'.lp.lp--sales .lp-poster__chip{background:#fff;border-color:var(--line);color:var(--muted);font-weight:600}',
'.lp.lp--sales .lp-heroimg img{object-position:50% 52%}',
/* 어두운 사진 위에서도 검은 글자가 읽히도록 스크림을 더 일찍 아이보리로 좁힙니다 */
'.lp.lp--sales .lp-hero--art .lp-hero__scrim{background:linear-gradient(180deg,rgba(var(--scrim),0) 0%,rgba(var(--scrim),.05) 10%,',
'  rgba(var(--scrim),.45) 22%,rgba(var(--scrim),.8) 34%,rgba(var(--scrim),.94) 44%,rgba(var(--scrim),.99) 54%,var(--bg) 64%)}',
'.lp.lp--sales .lp-photo-tag{background:rgba(23,21,19,.55)}',
'.lp.lp--sales .lp-svc__name,.lp.lp--sales .lp-svc__price{font-weight:500}',
'.lp.lp--sales .lp-svc__price{font-family:var(--f-accent);font-weight:600}',
'.lp.lp--sales .lp-svc__spec li::before{background:var(--gold)}',
'.lp.lp--sales .lp-btn{border-radius:999px;font-weight:750}',
'.lp.lp--sales .lp-hero .lp-btn{background:var(--gold);color:#171513;box-shadow:0 10px 26px rgba(182,130,94,.24)}',
'.lp.lp--sales .lp-btn--ghost,.lp.lp--sales .lp-hero .lp-btn--ghost{background:transparent;color:var(--ink);',
'  border-color:rgba(23,21,19,.24);box-shadow:none}',
'.lp.lp--sales .lp-btn--ghost:hover,.lp.lp--sales .lp-hero .lp-btn--ghost:hover{background:rgba(255,255,255,.6);border-color:var(--ink);filter:none}',
'.lp.lp--sales .lp-prb__tab{font-size:13.2px;font-weight:750}',
'.lp.lp--sales .lp-prb__tab.is-on{border-bottom-color:var(--gold)}',
'.lp.lp--sales .lp-prb__q{font-weight:400}',
'.lp.lp--sales .lp-prb__fix{color:var(--gold-2)}',
'.lp.lp--sales .lp-prb__ask{border-radius:var(--radius);box-shadow:0 12px 30px rgba(23,21,19,.05)}',
'.lp.lp--sales .lp-prb__ask-t{color:var(--gold-2)}',
'.lp.lp--sales .lp-cmp__bub--reply{background:#fff;border-color:var(--line)}',
'.lp.lp--sales .lp-cmp__card{border-radius:var(--radius)}',
'.lp.lp--sales .lp-cmp__card--after{border-color:rgba(182,130,94,.55);box-shadow:0 18px 50px rgba(23,21,19,.08)}',
'.lp.lp--sales .lp-cmp__card--after .lp-cmp__badge{color:var(--gold-2)}',
'.lp.lp--sales .lp-cmp__lines li::before{color:var(--gold)}',
'.lp.lp--sales .lp-opt--pick{border-color:rgba(182,130,94,.6);box-shadow:0 18px 50px rgba(23,21,19,.08)}',
'.lp.lp--sales .lp-opt__pick{background:var(--gold);color:#171513}',
'.lp.lp--sales .lp-price__p{font-weight:500}',
'.lp.lp--sales .lp-close{background:#171513;color:#F8F6F2}',
'.lp.lp--sales .lp-close .lp-btn{background:var(--gold);color:#171513;border-color:transparent}',
'.lp.lp--sales .lp-close .lp-btn--ghost{background:transparent;color:#F8F6F2;border-color:rgba(248,246,242,.32)}',
'.lp.lp--sales .lp-bar .lp-btn{background:var(--gold);color:#171513}',
'.lp.lp--sales .lp-bar .lp-bar-call{background:transparent;color:var(--ink);border-color:var(--line)}',
'.lp.lp--sales .lp-fab .lp-fab__k{background:#171513;border-color:#171513}',
/* 모바일 — 하단 고정 버튼에 첫 화면 CTA가 가리지 않게 */
'@media (max-width:759px){.lp.lp--sales .lp-hero--art .lp-hero__in{padding-bottom:calc(84px + env(safe-area-inset-bottom))}}',

/* 딥 블랙 납품·보증 카드 */
'.lp .lp-deliver-sec{padding:clamp(4px,1.6vw,12px) 0 clamp(22px,3.6vw,40px)}',
'.lp .lp-deliver{background:#171513;color:#F8F6F2;border-radius:var(--radius);padding:clamp(22px,3.4vw,42px)}',
'.lp-deliver__head{display:flex;align-items:center;gap:12px;font-size:10.4px;font-weight:800;letter-spacing:.2em;',
'  text-transform:uppercase;color:rgba(248,246,242,.62)}',
'.lp-deliver__badge{margin-left:auto;padding:4px 10px;border:1px solid rgba(182,130,94,.42);border-radius:999px;',
'  font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:none;color:var(--gold)}',
'.lp-deliver__grid{display:grid;gap:clamp(16px,2.6vw,32px);margin-top:clamp(16px,2.4vw,28px)}',
'@media (min-width:900px){.lp-deliver__grid{grid-template-columns:.86fr 1.14fr;align-items:start}}',
'.lp-deliver__t{font-family:var(--f-title);font-weight:400;font-size:clamp(20px,3vw,31px);line-height:1.45;',
'  letter-spacing:-.035em;color:#F8F6F2;word-break:keep-all}',
'.lp-deliver__t em{font-style:normal;color:var(--gold)}',
'.lp-deliver__list{display:grid;gap:0}',
'.lp-deliver__list li{display:grid;grid-template-columns:minmax(88px,.4fr) 1fr;gap:14px;padding:13px 0;',
'  border-bottom:1px solid rgba(248,246,242,.13);align-items:baseline}',
'.lp-deliver__list li:last-child{border-bottom:0;padding-bottom:0}',
'.lp-deliver__list b{font-family:var(--f-body);font-size:12.8px;font-weight:750;color:var(--gold);letter-spacing:-.01em}',
'.lp-deliver__list span{font-size:13px;line-height:1.7;color:rgba(248,246,242,.76);word-break:keep-all}',
'.lp-deliver__note{margin-top:14px;font-size:11.8px;line-height:1.8;color:rgba(248,246,242,.55)}',
'@media (max-width:560px){.lp-deliver__list li{grid-template-columns:1fr;gap:3px;padding:12px 0}}',

/* ══════════════════════════════════════════════════════════════
   v5 · 사진 배치 변형 3종 (2026-12-06)
   ① collage      다크 매거진 히어로 + 비대칭 3컷 + 스태거 카드
   ② metrics_grid 큰 숫자 3단 + 시설 사진 3열 + 3열 카드
   ③ zigzag       좌우 번갈아 스텝 + 타임라인 스트립 + 갤러리 컷
   ══════════════════════════════════════════════════════════════ */
'.lp ol{margin:0;padding:0;list-style:none}',
/* lp.html 처럼 <body class="lp"> 가 아닌 화면에서도 본문 색·글꼴이 테마를 따르게 */
'body:not(.lp) .lp{color:var(--ink)}',
/* 3열 변형은 사진이 항상 위 — 기본형의 짝수 항목 order:2 를 되돌립니다 */
'.lp.lp--collage .lp-svc__item:nth-child(even) .lp-svc__media,',
'.lp.lp--metrics_grid .lp-svc__item:nth-child(even) .lp-svc__media{order:0}',
'.lp .lp-clg__tag,.lp .lp-hero--clg .lp-photo-tag{position:absolute;left:10px;bottom:10px;padding:3px 9px;border-radius:999px;',
'  background:rgba(12,10,8,.55);color:rgba(255,255,255,.86);font-size:10px;font-weight:600;letter-spacing:.02em}',

/* ── ① 비대칭 콜라주 ─────────────────────────────────────── */
'.lp--collage{--clg-bg:#1C1611;--clg-ink:#F7F2E9;--clg-soft:rgba(247,242,233,.66);--clg-line:rgba(247,242,233,.2);--lx-r:0}',
'.lp--collage[data-theme="cafe"]{--clg-bg:#2A1A10;--clg-soft:rgba(255,246,233,.68)}',
'.lp--collage[data-theme="noir"]{--clg-bg:#0B0B0E;--clg-ink:#EFE9DC;--clg-soft:rgba(239,233,220,.6);--clg-line:rgba(239,233,220,.18)}',
'.lp--collage[data-theme="stay"]{--clg-bg:#221C16;--clg-ink:#F8F2E6}',
'.lp--collage[data-theme="dark"]{--clg-bg:#0D0D11;--clg-ink:#F4F1EA}',
'.lp--collage[data-theme="atelier"]{--clg-bg:#1D1812;--clg-ink:#FBF6EC}',
'.lp--collage[data-theme="sage"]{--clg-bg:#182019;--clg-ink:#F2F6F1}',
'.lp--collage[data-theme="flower"]{--clg-bg:#2B1D1A;--clg-ink:#FFF6F1}',
'.lp--collage[data-theme="cream"]{--clg-bg:#201D17;--clg-ink:#FAF6ED}',
'.lp--collage[data-theme="rose"]{--clg-bg:#2A121A;--clg-ink:#FFF2F4}',
'.lp--collage[data-theme="clinic"]{--clg-bg:#18251F;--clg-ink:#F3F8F4}',
'.lp--collage[data-theme="interior"]{--clg-bg:#1D1F1C;--clg-ink:#F5F3EE}',
'.lp--collage[data-theme="lawyer"]{--clg-bg:#141B2C;--clg-ink:#F7F1E1}',
'.lp--collage[data-theme="exportcar"]{--clg-bg:#060A12;--clg-ink:#E9EFFA}',
'.lp--collage[data-theme="academy"]{--clg-bg:#1A1533;--clg-ink:#F4F1FF}',
'.lp--collage .lp-hd{background:var(--clg-bg);color:var(--clg-ink)}',
'.lp--collage .lp-nav__brand{color:var(--clg-ink);letter-spacing:.26em}',
'.lp--collage .lp-nav__menu a{color:var(--clg-soft)}',
'.lp--collage .lp-nav__menu a:hover{color:var(--clg-ink)}',
'.lp--collage .lp-nav__cta{color:var(--clg-ink);border-bottom-color:var(--clg-line)}',
'.lp .lp-hero--clg{padding:0 0 clamp(26px,3.6vw,54px);background:var(--clg-bg);color:var(--clg-ink)}',
'.lp-clg{display:grid;grid-template-columns:1fr;gap:clamp(24px,3.4vw,44px);padding-top:clamp(20px,3.4vw,48px)}',
'@media (min-width:860px){.lp-clg{grid-template-columns:.88fr 1.12fr;gap:clamp(30px,4.8vw,72px);align-items:start;',
'  padding-top:clamp(30px,5vw,74px)}}',
'.lp-clg__txt{padding-top:clamp(0px,1.6vw,18px)}',
'.lp--collage .lp-eyebrow{color:var(--clg-soft);letter-spacing:.34em;font-size:10px}',
'.lp--collage .lp-h1{color:var(--clg-ink);font-weight:400;font-size:clamp(32px,4.6vw,58px);line-height:1.14;letter-spacing:-.03em;margin-top:clamp(14px,2vw,22px)}',
'.lp-clg__rule{display:block;width:36px;height:1px;margin:clamp(18px,2.4vw,28px) 0;background:var(--clg-line)}',
'.lp--collage .lp-hero__lead{color:var(--clg-soft);font-size:clamp(13.6px,1.5vw,15.6px);line-height:1.95;max-width:26em}',
'.lp--collage .lp-hero__meta{color:var(--clg-soft)}',
'.lp--collage .lp-hero__meta i{background:var(--clg-line)}',
'.lp--collage .lp-poster__chip{border-color:var(--clg-line);color:var(--clg-soft)}',
'.lp--collage .lp-hero__foot{margin-top:clamp(22px,3vw,34px)}',
'.lp--collage .lp-hero .lp-btn{background:var(--clg-ink);color:var(--clg-bg);border-radius:0}',
'.lp--collage .lp-hero .lp-btn--ghost{background:transparent;color:var(--clg-ink);border-color:var(--clg-line)}',
'.lp-clg__art{display:grid;grid-template-columns:1.12fr .88fr;grid-template-rows:auto auto;gap:clamp(8px,1.1vw,14px);align-items:start}',
'.lp-clg__shot{position:relative;margin:0;overflow:hidden;background:rgba(255,255,255,.05)}',
'.lp-clg__shot img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.2s cubic-bezier(.22,.68,.28,1)}',
'.lp-clg__shot:hover img{transform:scale(1.04)}',
'.lp-clg__shot--a{grid-row:1/3;aspect-ratio:3/4.2}',
'.lp-clg__shot--b{aspect-ratio:1/1;margin-top:clamp(18px,2.8vw,42px)}',
'.lp-clg__shot--c{aspect-ratio:5/4;margin-left:clamp(-26px,-2vw,0px);margin-top:clamp(-34px,-2.4vw,0px);',
'  box-shadow:-10px 14px 34px rgba(0,0,0,.28)}',
'@media (max-width:859px){.lp-clg__shot--c{margin-top:-14px;margin-left:0}}',
/* 콜라주형은 서비스를 3열 스태거 카드로 */
'@media (min-width:880px){',
'  .lp--collage .lp-svc__list{grid-template-columns:repeat(3,1fr);gap:clamp(16px,2.2vw,30px);align-items:start}',
'  .lp--collage .lp-svc__item{grid-template-columns:1fr;gap:16px;align-items:start}',
'  .lp--collage .lp-svc__item:nth-child(2){margin-top:clamp(22px,3.4vw,52px)}',
'  .lp--collage .lp-svc__item:nth-child(3){margin-top:clamp(8px,1.2vw,18px)}',
'  .lp--collage .lp-svc__media{aspect-ratio:4/5}',
'  .lp--collage .lp-svc__body{padding:0 2px}',
'  .lp--collage .lp-svc__name{font-size:clamp(17px,1.6vw,21px)}',
'  .lp--collage .lp-svc__desc{font-size:13.6px}',
'}',
'.lp--collage .lp-story__line{font-weight:400}',
'.lp--collage .lp-kicker{letter-spacing:.34em}',
'.lp--collage .lp-close{background:var(--clg-bg);color:var(--clg-ink)}',
'.lp--collage .lp-close .lp-btn{background:var(--clg-ink);color:var(--clg-bg)}',
'.lp--collage .lp-close .lp-btn--ghost{background:transparent;color:var(--clg-ink);border-color:var(--clg-line)}',

/* ── ② 큰 숫자 · 3열 그리드 ───────────────────────────────── */
'.lp--metrics_grid{--mg-bg:#FBFDFC;--mg-card:#FFFFFF;--mg-line:#E5EDEA;--mg-ink:#0F1E1A;--lx-r:16px}',
'.lp--metrics_grid[data-theme="clean"]{--mg-bg:#FBFCFE;--mg-line:#E1E9F3;--mg-ink:#0E1B2E}',
'.lp--metrics_grid[data-theme="clinic"]{--mg-bg:#F6FBF8;--mg-line:#DDEAE2;--mg-ink:#17241D}',
'.lp--metrics_grid[data-theme="rose"]{--mg-bg:#FFF9FA;--mg-line:#F1DFE3;--mg-ink:#2C2024}',
'.lp--metrics_grid[data-theme="exportcar"]{--mg-bg:#070C15;--mg-card:#0F1826;--mg-line:#1C2942;--mg-ink:#E9EFFA}',
'.lp--metrics_grid[data-theme="cream"]{--mg-bg:#FCF9F3;--mg-line:#E7E0D0;--mg-ink:#23201B}',
'.lp .lp-hero--mg{background:var(--mg-bg);padding:clamp(26px,3.8vw,54px) 0 clamp(24px,3.2vw,42px)}',
'.lp-mg{display:grid;grid-template-columns:1fr;gap:clamp(24px,3.4vw,46px);align-items:center}',
'@media (min-width:900px){.lp-mg{grid-template-columns:1.06fr .94fr;gap:clamp(30px,4.4vw,64px)}}',
'.lp--metrics_grid .lp-h1{font-weight:750;letter-spacing:-.035em;color:var(--mg-ink)}',
'.lp--metrics_grid .lp-eyebrow{display:inline-block;padding:4px 10px;border-radius:999px;background:var(--mg-card);',
'  border:1px solid var(--mg-line);color:var(--accent);font-size:10px;font-weight:800;letter-spacing:.1em}',
'.lp--metrics_grid .lp-hero__lead{color:var(--muted);font-size:clamp(13.8px,1.5vw,15.6px);line-height:1.95;max-width:28em;margin-top:14px}',
'.lp-mg__nums{display:grid;grid-template-columns:repeat(3,1fr);margin-top:clamp(22px,3vw,34px);border-top:1.5px solid var(--mg-ink)}',
'.lp-mg__num{padding:16px 14px 0 0;min-width:0}',
'.lp-mg__num+.lp-mg__num{padding-left:14px;border-left:1px solid var(--mg-line)}',
'.lp-mg__num b{display:block;font-family:' + P + ';font-size:clamp(26px,3.6vw,46px);font-weight:800;line-height:1;',
'  letter-spacing:-.045em;color:var(--accent);font-feature-settings:"tnum"}',
'.lp--metrics_grid[data-theme="exportcar"] .lp-mg__num b{color:#6FB3FF}',
'.lp-mg__num span{display:block;margin-top:9px;font-size:11.4px;line-height:1.5;color:var(--muted);word-break:keep-all}',
'.lp-mg__hero{position:relative;margin:0;overflow:hidden;background:var(--soft);border-radius:var(--lx-r,16px);aspect-ratio:4/3.2}',
'.lp-mg__hero img{width:100%;height:100%;object-fit:cover}',
'@media (min-width:900px){.lp-mg__hero{aspect-ratio:4/4.5}}',
'.lp .lp-mg__strip{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(8px,1.2vw,14px);margin-top:clamp(18px,2.4vw,28px)}',
'.lp .lp-mg__strip figure{position:relative;margin:0;overflow:hidden;background:var(--soft);aspect-ratio:3/4;border-radius:calc(var(--lx-r,16px) - 6px)}',
'.lp .lp-mg__strip img{width:100%;height:100%;object-fit:cover;display:block}',
'.lp .lp-mg__strip figcaption{position:absolute;left:0;right:0;bottom:0;padding:18px 13px 11px;font-size:11.4px;font-weight:750;',
'  color:#fff;background:linear-gradient(0deg,rgba(9,13,18,.78) 0%,rgba(9,13,18,.36) 58%,rgba(9,13,18,0) 100%)}',
'@media (max-width:600px){',
'  .lp .lp-mg__strip{grid-auto-flow:column;grid-auto-columns:70%;grid-template-columns:none;overflow-x:auto;',
'    scroll-snap-type:x mandatory;padding-bottom:8px;-webkit-overflow-scrolling:touch}',
'  .lp .lp-mg__strip figure{scroll-snap-align:start;aspect-ratio:3/3.6}',
'  .lp .lp-mg__strip::-webkit-scrollbar{height:4px}',
'  .lp .lp-mg__strip::-webkit-scrollbar-thumb{background:var(--line);border-radius:999px}',
'}',
'.lp--metrics_grid .lp-statsec{display:none}',
/* 서비스도 3열 카드로 */
'@media (min-width:860px){',
'  .lp--metrics_grid .lp-svc__list{grid-template-columns:repeat(3,1fr);gap:clamp(12px,1.8vw,22px);align-items:stretch}',
'  .lp--metrics_grid .lp-svc__item{grid-template-columns:1fr;gap:0;align-items:start;background:var(--mg-card);' +
    'border:1px solid var(--mg-line);border-radius:var(--lx-r,16px);overflow:hidden;padding-bottom:16px}',
'  .lp--metrics_grid .lp-svc__media{aspect-ratio:16/11;border-radius:0}',
'  .lp--metrics_grid .lp-svc__body{padding:14px 16px 0}',
'  .lp--metrics_grid .lp-svc__name{font-size:clamp(16px,1.5vw,19px)}',
'  .lp--metrics_grid .lp-svc__price{font-size:clamp(17px,1.6vw,21px);margin-top:6px}',
'  .lp--metrics_grid .lp-svc__desc{font-size:13.2px;margin-top:10px}',
'  .lp--metrics_grid .lp-svc__spec{margin-top:14px}',
'}',
'.lp--metrics_grid .lp-kicker{letter-spacing:.3em}',
'.lp--metrics_grid .lp-close{background:var(--mg-ink);color:var(--mg-bg)}',

/* ── ③ 좌우 지그재그 스텝 ─────────────────────────────────── */
'.lp--zigzag{--lx-r:4px}',
'.lp .lp-hero--zz{padding:clamp(24px,3.4vw,48px) 0 clamp(22px,3vw,40px)}',
'.lp-zz{display:grid;grid-template-columns:1fr;gap:clamp(22px,3.2vw,40px);align-items:start}',
'@media (min-width:860px){.lp-zz{grid-template-columns:1.02fr .98fr;gap:clamp(28px,4.4vw,60px)}}',
'.lp--zigzag .lp-h1{font-weight:600;letter-spacing:-.03em}',
'.lp-zz__hero{position:relative;margin:0;overflow:hidden;background:var(--soft);aspect-ratio:4/3;border-radius:2px}',
'.lp-zz__hero img{width:100%;height:100%;object-fit:cover;display:block}',
'@media (min-width:860px){.lp-zz__hero{aspect-ratio:4/4.2}}',
'.lp .lp-zz__idx{margin-top:clamp(20px,2.6vw,28px);border-top:1.5px solid var(--ink)}',
'.lp .lp-zz__idx li{display:grid;grid-template-columns:36px 1fr auto;gap:10px;align-items:baseline;padding:11px 0;border-bottom:1px solid var(--line)}',
'.lp-zz__idx b{font-family:var(--f-accent);font-size:11.6px;font-weight:800;color:var(--accent);letter-spacing:.08em}',
'.lp-zz__idx span{font-size:13.4px;font-weight:700;line-height:1.4;letter-spacing:-.01em}',
'.lp-zz__idx em{font-style:normal;font-size:12.2px;color:var(--muted);white-space:nowrap}',
'.lp .lp-zzrows{margin-top:clamp(26px,3.6vw,44px);display:grid;gap:clamp(30px,4.2vw,60px)}',
'.lp .lp-zzrow{display:grid;grid-template-columns:1fr;position:relative}',
'@media (min-width:860px){',
'  .lp .lp-zzrow{grid-template-columns:1.04fr .96fr;align-items:center}',
'  .lp .lp-zzrow:nth-child(even) .lp-zzrow__media{order:2}',
'  .lp .lp-zzrow:nth-child(even) .lp-zzrow__body{order:1;margin-left:0;margin-right:clamp(-30px,-2.4vw,0px)}',
'  .lp .lp-zzrow .lp-zzrow__body{margin-left:clamp(-30px,-2.4vw,0px);position:relative;z-index:2}',
'}',
'.lp-zzrow__media{position:relative;margin:0;overflow:hidden;background:var(--soft);aspect-ratio:4/3.4}',
'.lp-zzrow__media img{width:100%;height:100%;object-fit:cover;display:block}',
'@media (min-width:860px){.lp-zzrow__media{aspect-ratio:4/4.4}}',
'.lp-zzrow__body{background:var(--card);border:1px solid var(--line);padding:clamp(20px,2.4vw,30px);',
'  border-radius:4px;box-shadow:0 16px 40px rgba(20,18,16,.07)}',
'@media (max-width:859px){.lp-zzrow__body{margin:-26px 12px 0}}',
'.lp-zzrow__no{display:block;font-family:var(--f-accent);font-size:clamp(26px,3.6vw,42px);font-weight:800;line-height:1;',
'  color:var(--accent);opacity:.2;letter-spacing:-.04em}',
'.lp-zzrow__name{margin-top:8px;font-family:var(--f-title);font-size:clamp(19px,2.1vw,25px);font-weight:650;letter-spacing:-.025em;line-height:1.4}',
'.lp-zzrow__price{margin-top:8px;font-family:var(--f-accent);font-size:clamp(18px,2vw,23px);font-weight:650;color:var(--accent);letter-spacing:-.015em}',
'.lp-zzrow__desc{margin-top:12px;font-size:14px;line-height:1.9;color:var(--muted);white-space:pre-line}',
'.lp .lp-zzstrip{display:grid;grid-template-columns:repeat(var(--zzcols,3),1fr);gap:clamp(10px,1.6vw,20px);margin-top:clamp(20px,2.8vw,30px)}',
'.lp .lp-zzstrip__c{border-top:1.5px solid var(--ink);padding-top:14px}',
'.lp-zzstrip__n{display:block;font-family:var(--f-accent);font-size:11px;font-weight:800;color:var(--accent);letter-spacing:.1em}',
'.lp-zzstrip__d{margin-top:8px;font-size:11.6px;font-weight:750;color:var(--muted);letter-spacing:.02em}',
'.lp-zzstrip__t{margin-top:4px;font-size:14px;font-weight:650;line-height:1.45}',
'.lp-zzstrip__x{margin-top:6px;font-size:12.4px;line-height:1.7;color:var(--muted)}',
'@media (max-width:600px){.lp .lp-zzstrip{grid-template-columns:1fr!important;gap:0}',
'  .lp .lp-zzstrip__c{border-top:0;border-left:1px solid var(--line);padding:0 0 14px 14px}',
'  .lp .lp-zzstrip__c:first-child{border-top:0;padding-top:0}}',
'.lp .lp-zzgal{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(8px,1.2vw,14px)}',
'.lp .lp-zzgal figure{position:relative;margin:0;overflow:hidden;background:var(--soft);aspect-ratio:3/4;border-radius:2px}',
'.lp .lp-zzgal figure:nth-child(2){margin-top:clamp(14px,2.4vw,30px)}',
'.lp .lp-zzgal figure:nth-child(3){margin-top:clamp(6px,1vw,12px)}',
'.lp .lp-zzgal img{width:100%;height:100%;object-fit:cover;display:block}',
'.lp--zigzag .lp-kicker{letter-spacing:.32em}',
'.lp--zigzag .lp-close{background:var(--ink);color:var(--bg)}',
    ].join('\n') + SCT_CSS + '\n' + SCT2_CSS;
  }

  /* ── 조각 ────────────────────────────────────────────────── */
  function ctaLabel(p) { return p.cta.label || '문의하기'; }
  function ctaHref(p) { return href(p.cta.href, p.cta.kind); }
  function telOf(p) { return p.contact.phone ? href(p.contact.phone, 'phone') : ''; }

  /* 이미지 주소 — 'assets/…' 같은 상대 경로도 문서 기준 절대 주소로 풀어 넣습니다.
     (iframe 미리보기·lp.html·내려받은 HTML 어디서든 같은 사진이 뜨도록) */
  function mediaUrl(v, opts) {
    var s = S(v).trim();
    if (!s) return '';
    if (/^(https?:|data:|blob:)/i.test(s)) return s;
    if (opts && opts.baseUrl) {
      try { return new URL(s, opts.baseUrl).href; } catch (e) {}
    }
    return s;
  }

  function photoOf(p, opts) {
    return p.hero_image
      ? { src: mediaUrl(p.hero_image, opts), example: false }
      : { src: assetUrl(p.theme, opts, p.example_photo), example: true };
  }

  /* 상단 안내 띠 — 영업시간과 한 줄 안내, 닫기 버튼 */
  function openBar(p) {
    var bits = [];
    if (p.announce.text) bits.push(esc(p.announce.text));
    else {
      if (p.place.hours) bits.push('<b>OPEN</b>' + esc(p.place.hours));
      var note = p.announce.note || p.place.note;
      if (note) bits.push('<span class="lp-open__note"><span aria-hidden="true"> · </span>' + esc(note) + '</span>');
      else if (p.place.online_only) bits.push('<b>ONLINE</b>' + esc(ctaLabel(p)) + '은 온라인으로 받습니다');
    }
    if (!bits.length) return '';
    return '<div class="lp-open"><div class="lp-open__in">' + bits.join('') + '</div>' +
      '<button class="lp-open__x" type="button" aria-label="안내 닫기" onclick="var o=this.parentNode;o.parentNode.removeChild(o);">&times;</button></div>';
  }

  /* 브랜드 네비 */
  /* 업종 낱말 → 네비/가격 섹션 이름 */
  var WORD_RULES = [
    [/시공|도배|장판|강마루|인테리어|공사/, '시공 분야', '공사 금액'],
    [/필라테스|요가|운동|짐|클래스 수업/, '수업', '수강료'],
    [/네일|시술|뷰티|피부|에스테틱/, '시술', '시술 가격'],
    [/카페|로스팅|베이커리|디저트|메뉴|코스 요리|다이닝/, '메뉴', '가격'],
    [/촬영|사진관|스튜디오 프로필|인물 사진/, '촬영', '촬영 비용'],
    [/꽃|플라워/, '꽃', '가격'],
    [/숙소|스테이|펜션|독채|게스트하우스/, '객실', '요금'],
    [/수출|선적|통관/, '수출', '수출 비용'],
    [/중고차|매물|자동차|정비/, '매물', '매물 가격'],
    [/세무|회계|법률|법무|노무|변호|상담사무소/, '업무 분야', '상담·수임 비용'],
    [/세탁|청소|이사|픽업|생활/, '서비스', '서비스 요금'],
    [/가구|공방|원목|제작/, '제작', '제작 비용'],
    [/클래스|과정|강의|교육|아카데미/, '과정', '수강료'],
    [/한의원|병원|의원|진료|치료|추나/, '진료', '진료비']
  ];
  function ruleFor(p) {
    var hay = [p.name, p.eyebrow, p.menu_title].join(' ');
    for (var i = 0; i < WORD_RULES.length; i++) {
      if (WORD_RULES[i][0].test(hay)) return { nav: WORD_RULES[i][1], price: WORD_RULES[i][2] };
    }
    return null;
  }
  function navWord(p) {
    var key = '';
    Object.keys(NAV_WORDS).forEach(function (k) { if (!key && p.eyebrow.indexOf(k) > -1) key = k; });
    if (key) return NAV_WORDS[key];
    var r = ruleFor(p);
    return r ? r.nav : '서비스';
  }
  function navHtml(p, link) {
    var ctaText = /kakao|카톡|카카오/i.test(p.cta.kind + ' ' + p.cta.label + ' ' + p.cta.href) ? '카카오톡 문의' : (telOf(p) ? '전화 문의' : '문의하기');
    return '<nav class="lp-nav" aria-label="페이지 메뉴">' +
      '<a class="lp-nav__brand" href="#top">' + esc(p.name) + '</a>' +
      '<div class="lp-nav__menu">' +
        '<a href="#top">Main</a>' +
        '<a href="#svc">' + esc(navWord(p)) + '</a>' +
        '<a href="#story">Story</a>' +
        '<a href="#contact">Contact</a>' +
      '</div>' +
      '<a class="lp-nav__cta" href="' + esc(link || (telOf(p) || '#contact')) + '">' + esc(ctaText) + '</a>' +
    '</nav>';
  }

  /* 스크롤 진행 바 — 히어로를 지나면 부드럽게 채워집니다 */
  function progressHtml() {
    return '<div class="lp-prog" aria-hidden="true"><i></i></div>';
  }

  /* 미니 고정 헤더 — 상호명 + 문의하기 한 줄(스크롤하면 내려옵니다) */
  function topBarHtml(p, link, tel) {
    return '<div class="lp-top">' +
      '<div class="lp-top__in">' +
        '<a class="lp-top__brand" href="#top">' + esc(p.name) + '</a>' +
        '<div class="lp-top__right">' +
          (tel ? '<a class="lp-top__tel" href="' + esc(tel) + '" aria-label="전화하기">' + icon('phone') + '</a>' : '') +
          '<a class="lp-top__cta" href="' + esc(link || (tel || '#contact')) + '">' + esc(ctaLabel(p)) + icon('arrow') + '</a>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function chipsHtml(p) {
    var chips = p.features.map(function (f) { return f.t; }).filter(Boolean).slice(0, 3);
    if (!chips.length) chips = p.badges.slice(0, 3);
    if (!chips.length) return '';
    return '<div class="lp-poster__chips">' + chips.map(function (c) {
      return '<span class="lp-poster__chip">' + esc(c) + '</span>';
    }).join('') + '</div>';
  }

  function ctaButtons(p, link, tel, cls) {
    var h = '<div class="' + (cls || 'lp-hero-cta') + '">' +
      '<a class="lp-btn" href="' + esc(link || '#contact') + '">' + esc(ctaLabel(p)) + icon('arrow') + '</a>';
    if (tel && link !== tel) h += '<a class="lp-btn lp-btn--ghost" href="' + esc(tel) + '">' + icon('phone') + '전화하기</a>';
    return h + '</div>';
  }

  function heroHeading(p) {
    var tag = S(p.tagline).replace(/\s+$/, '');
    var flat = tag.replace(/\s*\n+\s*/g, ' ').trim();
    if (flat && flat.length <= 56) return { brand: p.name, h: tag, lead: '' };
    return { brand: '', h: p.name, lead: tag };
  }

  function metaLine(p) {
    var bits = [];
    if (p.place.hours) bits.push(icon('clock') + esc(p.place.hours));
    if (!p.place.online_only && p.place.address) bits.push(icon('pin') + esc(p.place.address));
    if (!bits.length) return '';
    return '<div class="lp-hero__meta">' + bits.map(function (b) { return '<span>' + b + '</span>'; }).join('<i></i>') + '</div>';
  }

  /* 본문 줄바꿈 — 한국어 문장이 마침표로 끝나면 다음 문장은 새 줄에서.
     숫자·소수(1.5평)·시간(09:00)·영문 약어는 건드리지 않습니다. */
  function prose(v) {
    var t = S(v);
    return t.replace(/([가-힣][”’"'」』】\)]?[.])[ \t]+/g, '$1\n')
            .replace(/([가-힣][.][”’"'」』】\)])[ \t]+/g, '$1\n');
  }

  /* 빈 줄로 나뉜 문단을 <p> 로 */
  function paraHtml(text, cls) {
    var parts = S(text).split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (!parts.length) return '';
    return parts.map(function (t) { return '<p class="' + cls + '">' + nl2br(prose(t)) + '</p>'; }).join('');
  }

  /* 모던·비즈니스 톤 — 선명한 고딕 큰 카피 + 우측 서브텍스트 + 듀얼 CTA */
  function isModern(layout) { return layout === 'checklist' || layout === 'architect' || layout === 'tech' || layout === 'agency'; }

  function heroHtml(p, photo, link, tel, opts) {
    var layout = layoutOfP(p);
    if (layout === 'collage') return heroCollage(p, photo, link, tel, opts);
    if (layout === 'metrics_grid') return heroMetrics(p, photo, link, tel, opts);
    if (layout === 'zigzag') return heroZigzag(p, photo, link, tel, opts);
    var band = (layout === 'review' || layout === 'banner' || layout === 'firm' || layout === 'agency');
    var modern = isModern(layout);
    /* 히어로 = 사진 + 글 한 덩어리. 사진을 깔고 그 위에 스크림·글을 올립니다. */
    var h = ['<header class="lp-hd"><div class="lp-wrap">', navHtml(p, link), '</div>',
      '<div class="lp-hero lp-hero--art' + (band ? ' lp-hero--band' : '') + (modern ? ' lp-hero--split' : '') + '">',
      '<figure class="lp-heroimg"><img src="' + esc(photo.src) + '" alt="' + esc(p.name) + (photo.example ? ' 예시 사진' : ' 대표 사진') + '" />' +
        (photo.example ? '<figcaption class="lp-photo-tag">예시 사진</figcaption>' : '') + '</figure>',
      '<span class="lp-hero__scrim" aria-hidden="true"></span>'];

    /* 모던 톤 — 사진 위에 얇은 안내 배지 */
    if (modern) {
      var badge = p.hero_badge || (p.features[0] && p.features[0].t) || (p.place && p.place.hours) || '';
      if (badge) h.push('<span class="lp-hero__badge">' + esc(badge) + '</span>');
    }

    h.push('<div class="lp-hero__in">');
    h.push('<div class="lp-hero__main">');
    if (p.eyebrow) h.push('<p class="lp-eyebrow">' + esc(p.eyebrow) + '</p>');
    if (layout === 'review' && p.quote.text) {
      h.push('<h1 class="lp-h1">' + nl2br(p.name) + '</h1>');
      h.push('<p class="lp-hero__quote">' + nl2br(prose(p.quote.text)) + '</p>');
      if (p.quote.from) h.push('<p class="lp-hero__from">' + esc(p.quote.from) + '</p>');
      h.push(heroAnnosHtml(p));
    } else {
      var head = heroHeading(p);
      h.push('<h1 class="lp-h1">' + hlHeadHtml(p, head.h) + '</h1>');
      h.push(heroAnnosHtml(p));
    }
    h.push('</div>');

    var side = [];
    if (layout === 'review' && p.quote.text) {
      if (p.tagline) side.push('<p class="lp-hero__lead">' + nl2br(p.tagline) + '</p>');
    } else {
      var head2 = heroHeading(p);
      if (head2.lead) side.push('<p class="lp-hero__lead">' + nl2br(head2.lead) + '</p>');
      else if (modern && p.story.body) {
        var first = S(p.story.body).split(/\n\s*\n/)[0].replace(/\s+/g, ' ').trim();
        var cut = first.search(/[가-힣][.]/);
        if (cut > 10 && cut < 130) first = first.slice(0, cut + 2);
        if (first) side.push('<p class="lp-hero__lead">' + esc(first) + '</p>');
      }
    }
    side.push(metaLine(p));
    h.push('<div class="lp-hero__side">' + side.join('') + '</div>');

    h.push('<div class="lp-hero__foot">' + chipsHtml(p) + ctaButtons(p, link, tel, 'lp-hero-cta') + '</div>');

    h.push('</div></div></header>');
    return h.join('');
  }

  /* ══ 사진 배치 변형 3종 ══════════════════════════════════════
     아래 세 히어로와 섹션들이 '확연히 다른 사진 배치'를 만듭니다. */

  /* 이모지·기호를 뗀 짧은 이름 — 사진 캡션·수치 라벨에 씁니다. */
  function cleanLabel(v) {
    return S(v).replace(/^[^\w가-힣]+/, '').trim();
  }

  /* 한 페이지에서 꺼낼 수 있는 사진 컷 목록.
     직접 올린 사진이 앞에 오고, 모자라면 같은 사진을 다른 크롭으로 돌려 씁니다.
     (예시 사진이면 화면에 늘 '예시 사진'이라고 찍힙니다) */
  function photoCuts(p, opts, need) {
    var pool = [], seen = {};
    function add(src, example) {
      var s = mediaUrl(src, opts) || S(src).trim();
      if (!s || seen[s]) return;
      seen[s] = 1;
      pool.push({ src: s, example: !!example });
    }
    add(p.hero_image, false);
    (p.photos || []).forEach(function (u) { add(u, false); });
    add(p.trust_image, false);
    add(p.timeline_image, false);
    p.menu.forEach(function (m) { add(m.image, false); });
    p.tabs.forEach(function (t) { add(t.image, false); });
    p.process_steps.forEach(function (st) { add(st.image, false); });
    if (!pool.length) add(assetUrl(p.theme, opts, p.example_photo), true);
    var POS = ['50% 42%', '32% 58%', '74% 34%', '52% 78%'];
    var out = [];
    for (var i = 0; i < need; i++) {
      var it = pool[i % pool.length];
      out.push({
        src: it.src,
        example: it.example,
        pos: POS[i % POS.length],
        alt: p.name + (i === 0 ? ' 대표 사진' : ' 현장 사진')
      });
    }
    return out;
  }

  /* ① 비대칭 콜라주 — 다크 매거진 히어로 (큰 세로 컷 + 어긋난 서브 컷 2장) */
  function heroCollage(p, photo, link, tel, opts) {
    var head = heroHeading(p);
    var cuts = photoCuts(p, opts, 3);
    var h = ['<header class="lp-hd"><div class="lp-wrap">', navHtml(p, link), '</div>',
      '<div class="lp-hero lp-hero--clg"><div class="lp-wrap lp-clg">',
      '<div class="lp-clg__txt">'];
    if (p.eyebrow) h.push('<p class="lp-eyebrow">' + esc(p.eyebrow) + '</p>');
    h.push('<h1 class="lp-h1">' + hlHeadHtml(p, head.h) + '</h1>');
    h.push(heroAnnosHtml(p));
    h.push('<span class="lp-clg__rule" aria-hidden="true"></span>');
    if (head.lead) h.push('<p class="lp-hero__lead">' + nl2br(head.lead) + '</p>');
    h.push(metaLine(p));
    h.push('<div class="lp-hero__foot">' + chipsHtml(p) + ctaButtons(p, link, tel, 'lp-hero-cta') + '</div>');
    h.push('</div>');
    h.push('<div class="lp-clg__art">' + cuts.map(function (c, i) {
      return '<figure class="lp-clg__shot lp-clg__shot--' + 'abc'.charAt(i) + '">' +
        '<img src="' + esc(c.src) + '" alt="' + esc(c.alt) + (c.example ? ' 예시 사진' : '') + '"' +
          (i ? ' loading="lazy"' : '') + ' style="object-position:' + esc(c.pos) + '" />' +
        (c.example ? '<figcaption class="lp-clg__tag">예시 사진</figcaption>' : '') +
      '</figure>';
    }).join('') + '</div>');
    h.push('</div></div></header>');
    return h.join('');
  }

  /* 히어로에 크게 세울 수치 3개 — stats 가 없으면 강점 문장의 숫자를 꺼냅니다. */
  function metricsOf(p) {
    var list = p.stats.map(function (s) { return { v: s.v, k: s.k }; });
    if (!list.length) {
      p.features.slice(0, 3).forEach(function (f, i) {
        var m = S(f.d + ' ' + f.t).match(/(\d[\d,.]*\s?(?:%|시간|일|분|초|원|개|명|년|회|배|kg|평|곳|주|개월|가지|칸|컷|석|m\b))/);
        list.push({ v: m ? m[1].replace(/\s+/g, '') : ('0' + (i + 1)), k: cleanLabel(f.t) });
      });
    }
    return list.filter(function (s) { return s.v || s.k; }).slice(0, 3);
  }

  /* ② 큰 숫자 · 3열 그리드 — 밝은 바탕 + 수치 3단 + 시설 사진 3열 */
  function heroMetrics(p, photo, link, tel, opts) {
    var head = heroHeading(p);
    var nums = metricsOf(p);
    var h = ['<header class="lp-hd"><div class="lp-wrap">', navHtml(p, link), '</div>',
      '<div class="lp-hero lp-hero--mg"><div class="lp-wrap lp-mg">',
      '<div class="lp-mg__txt">'];
    if (p.eyebrow) h.push('<p class="lp-eyebrow">' + esc(p.eyebrow) + '</p>');
    h.push('<h1 class="lp-h1">' + hlHeadHtml(p, head.h) + '</h1>');
    h.push(heroAnnosHtml(p));
    if (head.lead) h.push('<p class="lp-hero__lead">' + nl2br(head.lead) + '</p>');
    h.push(metaLine(p));
    if (nums.length) {
      h.push('<div class="lp-mg__nums">' + nums.map(function (n) {
        return '<div class="lp-mg__num"><b>' + esc(n.v) + '</b><span>' + esc(n.k) + '</span></div>';
      }).join('') + '</div>');
    }
    h.push('<div class="lp-hero__foot">' + ctaButtons(p, link, tel, 'lp-hero-cta') + '</div>');
    h.push('</div>');
    h.push('<figure class="lp-mg__hero"><img src="' + esc(photo.src) + '" alt="' + esc(p.name) +
      (photo.example ? ' 예시 사진' : ' 시설 사진') + '" />' +
      (photo.example ? '<figcaption class="lp-photo-tag">예시 사진</figcaption>' : '') + '</figure>');
    h.push('</div></div></header>');
    return h.join('');
  }

  /* 시설 / 현장 사진 3열 — 모바일에서는 가로 스크롤 */
  function metricsStripHtml(p, opts) {
    var cuts = photoCuts(p, opts, 3);
    var labels = p.features.map(function (f) { return cleanLabel(f.t); }).filter(Boolean).slice(0, 3);
    if (labels.length < 3) p.tabs.forEach(function (t) { if (labels.length < 3 && t.name) labels.push(t.name); });
    if (labels.length < 3) p.menu.forEach(function (m) { if (labels.length < 3 && m.name) labels.push(m.name); });
    return '<section class="lp-sec lp-mgstrip"><p class="lp-kicker">Facility</p>' +
      '<h2 class="lp-h2">' + esc(p.name) + ' 현장</h2>' +
      '<div class="lp-mg__strip">' + cuts.map(function (c, i) {
        return '<figure><img src="' + esc(c.src) + '" alt="' + esc(p.name + ' ' + (labels[i] || '현장') + ' 사진') + '"' +
          ' loading="lazy" style="object-position:' + esc(c.pos) + '" />' +
          '<figcaption>' + esc(labels[i] || '현장') + '</figcaption></figure>';
      }).join('') + '</div></section>';
  }

  /* ③ 좌우 지그재그 — 히어로 옆에 단계 목차(01·02·03)를 세로로 */
  function heroZigzag(p, photo, link, tel, opts) {
    var head = heroHeading(p);
    var idx = p.menu.length
      ? p.menu.slice(0, 3).map(function (m) { return { t: m.name, s: m.price || m.note || '' }; })
      : p.features.slice(0, 3).map(function (f) { return { t: cleanLabel(f.t), s: '' }; });
    var h = ['<header class="lp-hd"><div class="lp-wrap">', navHtml(p, link), '</div>',
      '<div class="lp-hero lp-hero--zz"><div class="lp-wrap lp-zz">',
      '<div class="lp-zz__txt">'];
    if (p.eyebrow) h.push('<p class="lp-eyebrow">' + esc(p.eyebrow) + '</p>');
    h.push('<h1 class="lp-h1">' + hlHeadHtml(p, head.h) + '</h1>');
    h.push(heroAnnosHtml(p));
    if (head.lead) h.push('<p class="lp-hero__lead">' + nl2br(head.lead) + '</p>');
    h.push(metaLine(p));
    if (idx.length) {
      h.push('<ol class="lp-zz__idx">' + idx.map(function (it, i) {
        return '<li><b>' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</b><span>' + nl2br(it.t) + '</span>' +
          (it.s ? '<em>' + esc(it.s) + '</em>' : '<em></em>') + '</li>';
      }).join('') + '</ol>');
    }
    h.push('<div class="lp-hero__foot">' + chipsHtml(p) + ctaButtons(p, link, tel, 'lp-hero-cta') + '</div>');
    h.push('</div>');
    h.push('<figure class="lp-zz__hero"><img src="' + esc(photo.src) + '" alt="' + esc(p.name) +
      (photo.example ? ' 예시 사진' : ' 대표 사진') + '" />' +
      (photo.example ? '<figcaption class="lp-photo-tag">예시 사진</figcaption>' : '') + '</figure>');
    h.push('</div></div></header>');
    return h.join('');
  }

  /* 지그재그 스텝 카드 — 사진과 글이 좌↔우 번갈아 */
  function zzShowcaseHtml(p, items, opts) {
    var cuts = photoCuts(p, opts, Math.max(3, items.length));
    return '<section class="lp-sec lp-svc lp-zzsec" id="svc">' +
      '<p class="lp-kicker">' + (p.menu.length ? 'Step' : 'Point') + '</p>' +
      '<h2 class="lp-h2">' + esc(p.menu.length ? p.menu_title : (p.name + particleGa(p.name) + ' 하는 일')) + '</h2>' +
      '<div class="lp-zzrows">' + items.map(function (it, i) {
        var c = cuts[i % cuts.length];
        var src = it.image ? mediaUrl(it.image, opts) : c.src;
        var example = !it.image && c.example;
        return '<article class="lp-zzrow">' +
          '<figure class="lp-zzrow__media"><img src="' + esc(src) + '" alt="' + esc(p.name + ' ' + (it.name || '진행') + ' 사진') + '"' +
            ' loading="lazy" style="object-position:' + esc(c.pos) + '" />' +
            calloutOf(it) +
            (example ? '<figcaption class="lp-svc__cap">예시 사진</figcaption>' : '') + '</figure>' +
          '<div class="lp-zzrow__body">' +
            '<span class="lp-zzrow__no">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
            '<h3 class="lp-zzrow__name">' + nl2br(it.name || '') + '</h3>' +
            (it.price ? '<p class="lp-zzrow__price">' + esc(it.price) + '</p>' : '') +
            (it.meta ? '<p class="lp-svc__meta">' + nl2br(it.meta) + '</p>' : (it.note ? '<p class="lp-svc__meta">' + nl2br(it.note) + '</p>' : '')) +
            (it.desc ? '<p class="lp-zzrow__desc">' + nl2br(prose(it.desc)) + '</p>' : '') +
            svcSpecList(it.specs) +
          '</div></article>';
      }).join('') + '</div>' +
      (p.menu_note ? '<div class="lp-more">' + icon('clock') + '<span>' + esc(p.menu_note) + '</span></div>' : '') +
    '</section>';
  }

  /* 지그재그형 타임라인 — 세로 표 대신 가로 스트립 */
  function zzTimelineHtml(p) {
    if (!p.timeline.length) return '';
    return '<section class="lp-sec lp-zzstep"><p class="lp-kicker">Schedule</p>' +
      '<h2 class="lp-h2">' + esc(p.timeline_title) + '</h2>' +
      (p.timeline_note ? '<p class="lp-body">' + nl2br(prose(p.timeline_note)) + '</p>' : '') +
      '<div class="lp-zzstrip" style="--zzcols:' + Math.min(Math.max(p.timeline.length, 2), 4) + '">' + p.timeline.map(function (t, i) {
        return '<div class="lp-zzstrip__c"><span class="lp-zzstrip__n">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
          (t.d ? '<p class="lp-zzstrip__d">' + nl2br(t.d) + '</p>' : '') +
          (t.t ? '<p class="lp-zzstrip__t">' + nl2br(t.t) + '</p>' : '') +
          (t.d2 ? '<p class="lp-zzstrip__x">' + nl2br(prose(t.d2)) + '</p>' : '') + '</div>';
      }).join('') + '</div></section>';
  }

  /* 지그재그형 갤러리 — 마무리 직전 3컷 */
  function zzGalleryHtml(p, opts) {
    var cuts = photoCuts(p, opts, 3);
    return '<section class="lp-sec lp-zzgalw"><p class="lp-kicker">Gallery</p>' +
      '<h2 class="lp-h2">' + esc(p.name) + ' 현장</h2>' +
      '<div class="lp-zzgal">' + cuts.map(function (c, i) {
        return '<figure><img src="' + esc(c.src) + '" alt="' + esc(p.name + ' 현장 사진 ' + (i + 1)) + '"' +
          ' loading="lazy" style="object-position:' + esc(c.pos) + '" />' +
          (c.example ? '<figcaption class="lp-svc__cap">예시 사진</figcaption>' : '') + '</figure>';
      }).join('') + '</div></section>';
  }
  function storyHtml(p) {
    if (!p.story.body && !p.story.title) return '';
    var body = p.story.body;
    return '<section class="lp-sec lp-story" id="story">' +
      '<div><p class="lp-kicker">Story</p>' +
        '<h2 class="lp-h2 lp-story__line">' + nl2br(p.story.title) + '</h2></div>' +
      (body ? '<div class="lp-story__text">' + paraHtml(body, 'lp-body lp-story__body') + '</div>' : '<div></div>') +
    '</section>';
  }

  /* 2단 서비스 쇼케이스 — 사진 + 이름/가격/조건/설명/스펙 */
  function svcSpecList(items) {
    if (!items || !items.length) return '';
    return '<ul class="lp-svc__spec">' + items.map(function (it) {
      return '<li>' + nl2br(it.t || it) + '</li>';
    }).join('') + '</ul>';
  }

  /* 사진 위 한 줄 콜아웃 — 그 항목만의 조건을 짧게 줄여 답니다. */
  function calloutOf(it) {
    var raw = S(it.callout || '');
    raw = raw.replace(/\s*\n+\s*/g, ' ').replace(/\s+/g, ' ').trim();
    if (!raw) return '';
    if (raw.length > 18) raw = raw.slice(0, 17).trim() + '…';
    return '<span class="lp-callout">' + esc(raw) + '</span>';
  }
  function showcaseHtml(p, opts) {
    var items = [];
    p.menu.slice(0, 3).forEach(function (m, i) {
      var specs = m.list.length ? m.list : [];
      if (!specs.length && p.features[i]) specs = [{ t: p.features[i].t }];
      items.push({
        name: m.name,
        price: m.price,
        meta: m.meta || '',
        desc: m.desc || (p.features[i] ? p.features[i].d : ''),
        note: m.note,
        image: m.image,
        specs: specs,
        /* 사진 위 배지 — 이 항목만의 조건이 있을 때만 달아요.
           (업종 공통 장점을 달면 카드마다 같은 말이 반복됩니다) */
        callout: m.meta || (m.list.length ? (m.list[0] && (m.list[0].t || m.list[0])) : '') || m.note || ''
      });
    });
    /* 메뉴가 없거나 하나뿐이면 강점(features)으로 쇼케이스를 만듭니다 */
    if (items.length < 2 && p.features.length >= 2) {
      items = p.features.slice(0, 3).map(function (f, i) {
        return { name: f.t, price: '', meta: '', desc: f.d, note: '', image: '', specs: [] };
      });
    }
    if (!items.length) return '';
    var variant = layoutOfP(p);
    if (variant === 'zigzag') return zzShowcaseHtml(p, items, opts);
    var media = photoOf(p, opts);
    /* 콜라주·3열 그리드는 카드마다 다른 컷을 씁니다(사진이 한 장이면 다른 크롭). */
    var cuts = (variant === 'collage' || variant === 'metrics_grid') ? photoCuts(p, opts, Math.max(3, items.length)) : [];
    return '<section class="lp-sec lp-svc" id="svc">' +
      '<p class="lp-kicker">' + (p.menu.length ? 'Service' : 'What we do') + '</p>' +
      '<h2 class="lp-h2">' + esc(p.menu.length ? p.menu_title : (p.name + particleGa(p.name) + ' 하는 일')) + '</h2>' +
      '<div class="lp-svc__list">' + items.map(function (it, i) {
        var cut = cuts.length ? cuts[i % cuts.length] : null;
        var src = it.image ? mediaUrl(it.image, opts) : (cut ? cut.src : media.src);
        var example = !it.image && (cut ? cut.example : media.example);
        var pos = cut ? cut.pos : (i % 2 ? '62% 58%' : '48% 52%');
        return '<article class="lp-svc__item">' +
          '<figure class="lp-svc__media"><img src="' + esc(src) + '" alt="' + esc(p.name + ' ' + (it.name || '서비스') + ' 사진') + '" loading="lazy" style="object-position:' + pos + '" />' +
            calloutOf(it) +
            (example ? '<figcaption class="lp-svc__cap">예시 사진</figcaption>' : '') + '</figure>' +
          '<div class="lp-svc__body">' +
            '<h3 class="lp-svc__name">' + nl2br(it.name || '') + '</h3>' +
            (it.price ? '<p class="lp-svc__price">' + esc(it.price) + '</p>' : '') +
            (it.meta ? '<p class="lp-svc__meta">' + nl2br(it.meta) + '</p>' : (it.note ? '<p class="lp-svc__meta">' + nl2br(it.note) + '</p>' : '')) +
            (it.desc ? '<p class="lp-svc__desc">' + nl2br(prose(it.desc)) + '</p>' : '') +
            svcSpecList(it.specs) +
          '</div>' +
        '</article>';
      }).join('') + '</div>' +
      (p.menu_note ? '<div class="lp-more">' + icon('clock') + '<span>' + esc(p.menu_note) + '</span></div>' : '') +
    '</section>';
  }

  /* 숫자 약속 띠 */
  function promiseHtml(p) {
    if (!p.promise.line && !p.promise.note) return '';
    return '<section class="lp-sec lp-promise">' +
      (p.promise.line ? '<p class="lp-promise__line">' + nl2br(p.promise.line) + '</p>' : '') +
      (p.promise.note ? '<p class="lp-promise__note">' + nl2br(prose(p.promise.note)) + '</p>' : '') +
    '</section>';
  }

  /* 약속 3단계 — 01 확인 → 02 맞춤 → 03 마무리 (업종에 맞춰 자동으로 들어갑니다) */
  function promiseStepsHtml(p) {
    if (!p.promise_steps.length) return '';
    return '<section class="lp-sec lp-pssec">' +
      '<p class="lp-kicker">Promise</p>' +
      '<h2 class="lp-h2">' + esc(p.promise_title) + '</h2>' +
      (p.promise_note ? '<p class="lp-body">' + nl2br(prose(p.promise_note)) + '</p>' : '') +
      '<div class="lp-ps">' + p.promise_steps.map(function (x, i) {
        return '<article class="lp-ps__card" style="--lp-i:' + i + '">' +
          '<span class="lp-ps__no">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
          (x.t ? '<h3 class="lp-ps__t">' + nl2br(x.t) + '</h3>' : '') +
          (x.d ? '<p class="lp-ps__d">' + nl2br(prose(x.d)) + '</p>' : '') +
        '</article>';
      }).join('') + '</div>' +
    '</section>';
  }

  /* 옵션 3단 비교 — 포함(✓) / 고객 준비(□) 를 나눠 보여 줍니다 */
  function optionsHtml(p) {
    if (!p.options.length) return '';
    return '<section class="lp-sec lp-opts-sec"><p class="lp-kicker">Option</p>' +
      '<h2 class="lp-h2">' + esc(p.options_title) + '</h2>' +
      (p.options_note ? '<p class="lp-body">' + nl2br(prose(p.options_note)) + '</p>' : '') +
      '<div class="lp-opts">' + p.options.map(function (o, oi) {
        var yes = o.list.filter(function (it) { return it.on; });
        var no = o.list.filter(function (it) { return !it.on; });
        return '<div class="lp-opt' + (o.pick ? ' lp-opt--pick' : '') + '" style="--lp-i:' + oi + '">' +
          (o.pick ? '<span class="lp-opt__pick">추천</span>' : '') +
          (o.name ? '<p class="lp-opt__name">' + nl2br(o.name) + '</p>' : '') +
          (o.desc ? '<p class="lp-opt__desc">' + nl2br(o.desc) + '</p>' : '') +
          (o.price ? '<p class="lp-opt__price">' + esc(o.price) + '</p>' : '') +
          (yes.length ? '<div class="lp-opt__grp"><p class="lp-opt__gt">포함</p><ul class="lp-opt__list">' + yes.map(function (it) {
            return '<li>' + nl2br(it.t) + '</li>';
          }).join('') + '</ul></div>' : '') +
          (no.length ? '<div class="lp-opt__grp"><p class="lp-opt__gt">고객 준비</p><ul class="lp-opt__list lp-opt__list--no">' + no.map(function (it) {
            return '<li>' + nl2br(it.t) + '</li>';
          }).join('') + '</ul></div>' : '') +
        '</div>';
      }).join('') + '</div></section>';
  }

  /* 걱정 3가지 → 해법 — 탭을 누르면 내용이 바뀝니다(inline JS) */
  function problemsHtml(p) {
    if (!p.problems.length) return '';
    var head = p.problems.map(function (x, i) {
      return '<button type="button" class="lp-prb__tab' + (i === 0 ? ' is-on' : '') + '" data-i="' + i + '" role="tab"' +
        ' aria-selected="' + (i === 0 ? 'true' : 'false') + '"' +
        ' onclick="var b=this,r=b.parentNode.parentNode;' +
        'var ts=r.querySelectorAll(&quot;.lp-prb__tab&quot;);for(var j=0;j<ts.length;j++){ts[j].className=ts[j].className.replace(&quot; is-on&quot;,&quot;&quot;);ts[j].setAttribute(&quot;aria-selected&quot;,&quot;false&quot;)}' +
        'b.className+=&quot; is-on&quot;;b.setAttribute(&quot;aria-selected&quot;,&quot;true&quot;);' +
        'var ps=r.querySelectorAll(&quot;.lp-prb__pane&quot;);for(var k=0;k<ps.length;k++){ps[k].className=ps[k].className.replace(&quot; is-on&quot;,&quot;&quot;);' +
        'if(ps[k].getAttribute(&quot;data-i&quot;)===b.getAttribute(&quot;data-i&quot;))ps[k].className+=&quot; is-on&quot;}">' +
        '<span class="lp-prb__n">' + (i + 1 < 10 ? '0' + (i + 1) : (i + 1)) + '</span>' +
        esc(x.tab || ('걱정 ' + (i + 1))) + '</button>';
    }).join('');
    var panes = p.problems.map(function (x, i) {
      var steps = x.steps.map(function (st, j) {
        return '<p class="lp-prb__step"><b>' + (j + 1 < 10 ? '0' + (j + 1) : (j + 1)) + '</b>' +
          (st.t ? '<span>' + esc(st.t) + '</span>' : '') +
          (st.d ? '<em>' + nl2br(st.d) + '</em>' : '') + '</p>';
      }).join('');
      return '<div class="lp-prb__pane' + (i === 0 ? ' is-on' : '') + '" data-i="' + i + '" role="tabpanel">' +
        '<div class="lp-prb__left">' +
          (x.q ? '<p class="lp-prb__q">' + nl2br(x.q) + '</p>' : '') +
          (x.body ? '<p class="lp-prb__body">' + nl2br(x.body) + '</p>' : '') +
          (x.fix ? '<p class="lp-prb__fix">' + nl2br(x.fix) + '</p>' : '') +
          steps +
          (x.note ? '<p class="lp-prb__note">' + nl2br(x.note) + '</p>' : '') +
        '</div>' +
        ((x.ask || x.answer) ? '<aside class="lp-prb__ask">' +
          '<p class="lp-prb__ask-t">상담에서 자주 나오는 질문</p>' +
          (x.ask ? '<p class="lp-prb__ask-q">' + nl2br(x.ask) + '</p>' : '') +
          (x.answer ? '<p class="lp-prb__ask-a">' + nl2br(x.answer) + '</p>' : '') +
        '</aside>' : '') +
      '</div>';
    }).join('');
    return '<section class="lp-sec lp-prbsec"><p class="lp-kicker">Problem</p>' +
      '<h2 class="lp-h2">' + nl2br(p.problems_title) + '</h2>' +
      (p.problems_note ? '<p class="lp-body">' + nl2br(p.problems_note) + '</p>' : '') +
      '<div class="lp-prb"><div class="lp-prb__head" role="tablist">' + head + '</div>' + panes + '</div>' +
    '</section>';
  }

  /* 요청 → 반영 전 / 반영 후 — 위에 좌우로 끌어 보는 비교 슬라이더를 둡니다.
     스위치를 끄면 이 섹션 자체를 그리지 않습니다 — 섹션 번호(01·02…)는
     .lp-kicker 카운터로 매기므로 앞뒤 번호가 자연히 이어집니다. */
  function compareHtml(p, link) {
    if (p.compare_show === false) return '';
    var c = p.compare || {};
    var hasCmp = !!(c.before && c.after && (c.before.head || c.after.head));
    function card(side, cls, fallback) {
      return '<div class="lp-cmp__card lp-cmp__card--' + cls + '">' +
        '<div class="lp-cmp__top"><span class="lp-cmp__badge">' + esc(side.label || fallback) + '</span>' +
          (side.tag ? '<span class="lp-cmp__tag">' + esc(side.tag) + '</span>' : '') + '</div>' +
        '<div class="lp-cmp__screen">' +
          '<div class="lp-cmp__video"><p class="lp-cmp__hook">' + nl2br(side.head) + '</p>' +
            (side.sub ? '<span class="lp-cmp__sub">' + nl2br(side.sub) + '</span>' : '') + '</div>' +
          (side.lines.length ? '<ul class="lp-cmp__lines">' + side.lines.map(function (l) {
            return '<li>' + nl2br(l) + '</li>';
          }).join('') + '</ul>' : '') +
        '</div>' +
      '</div>';
    }
    var h2 = hasCmp ? (c.title || '이용 전과 후가\n이렇게 달라집니다') : '고민하던 때와,\n지금을 비교해 보세요';
    var note = hasCmp ? c.note : '왼쪽은 다른 곳에서 겪던 일, 오른쪽은 이 곳에서 해결된 모습입니다.\n좌우로 움직여 차이를 확인해 보세요.';
    var chat = '';
    if (c.ask || c.reply) {
      chat = '<div class="lp-cmp">' +
        (c.ask ? '<div class="lp-cmp__line lp-cmp__line--ask"><span class="lp-cmp__who">' + esc(c.ask_label || '대표님 요청') + '</span>' +
          '<p class="lp-cmp__bub lp-cmp__bub--ask">' + nl2br(c.ask) + '</p></div>' : '') +
        (c.reply ? '<div class="lp-cmp__line lp-cmp__line--reply"><span class="lp-cmp__who">' + esc(c.reply_label || '숏폼레시피') + '</span>' +
          '<p class="lp-cmp__bub lp-cmp__bub--reply">' + nl2br(c.reply) + '</p></div>' : '') +
      '</div>';
    }
    return '<section class="lp-sec lp-cmpsec"><p class="lp-kicker">이용 전과 후</p>' +
      '<h2 class="lp-h2">' + nl2br(h2) + '</h2>' +
      (note ? '<p class="lp-body">' + nl2br(prose(note)) + '</p>' : '') +
      chat + baHtml(p, link) +
      (hasCmp ? '<div class="lp-cmp__pair">' + card(c.before, 'before', '반영 전') + card(c.after, 'after', '반영 후') + '</div>' : '') +
    '</section>';
  }

  /* 딥 블랙 납품·보증 카드 — sales.html 의 '납품 구성' 카드 */
  function deliverHtml(p) {
    var v = p.deliver;
    if (!v.title && !v.items.length) return '';
    var rows = v.items.map(function (it) {
      return '<li>' +
        (it.b ? '<b>' + esc(it.b) + '</b>' : '<b></b>') +
        (it.d ? '<span>' + nl2br(it.d) + '</span>' : '<span></span>') +
      '</li>';
    }).join('');
    return '<div class="lp-deliver-sec"><div class="lp-deliver">' +
      '<div class="lp-deliver__head"><span>' + esc(v.kicker) + '</span>' +
        (v.badge ? '<span class="lp-deliver__badge">' + esc(v.badge) + '</span>' : '') +
      '</div>' +
      '<div class="lp-deliver__grid">' +
        (v.title ? '<p class="lp-deliver__t">' + nl2br(v.title) + '</p>' : '<span></span>') +
        '<div>' +
          (rows ? '<ul class="lp-deliver__list">' + rows + '</ul>' : '') +
          (v.note ? '<p class="lp-deliver__note">' + nl2br(prose(v.note)) + '</p>' : '') +
        '</div>' +
      '</div>' +
    '</div></div>';
  }

  /* 탭 선택 카드 — 탭을 누르면 사진과 조건표가 바뀝니다(inline JS) */
  function tabsHtml(p, opts) {
    if (p.tabs.length < 2) return '';
    var items = p.tabs;
    var head = items.map(function (t, i) {
      return '<button type="button" class="lp-tab' + (i === 0 ? ' is-on' : '') + '" data-i="' + i + '"' +
        ' onclick="var b=this,r=b.parentNode.parentNode;' +
        'var ts=r.querySelectorAll(&quot;.lp-tab&quot;);for(var j=0;j<ts.length;j++){ts[j].className=ts[j].className.replace(&quot; is-on&quot;,&quot;&quot;)}' +
        'b.className+=&quot; is-on&quot;;' +
        'var ps=r.querySelectorAll(&quot;.lp-pane&quot;);for(var k=0;k<ps.length;k++){ps[k].className=ps[k].className.replace(&quot; is-on&quot;,&quot;&quot;);' +
        'if(ps[k].getAttribute(&quot;data-i&quot;)===b.getAttribute(&quot;data-i&quot;))ps[k].className+=&quot; is-on&quot;}">' +
        '<span class="lp-tab__n">' + esc(t.name) + '</span>' +
        (t.sub ? '<span class="lp-tab__s">' + esc(t.sub).replace(/(\d[\d,.]*[가-힣a-zA-Z%]+)/g, '<span style="white-space:nowrap">$1</span>') + '</span>' : '') +
      '</button>';
    }).join('');
    var panes = items.map(function (t, i) {
      var media = (mediaUrl(t.image, opts) || mediaUrl(p.hero_image, opts) || assetUrl(p.theme, opts, p.example_photo));
      var rows = t.rows.map(function (r) {
        return '<div class="lp-pane__row"><span class="lp-pane__k">' + esc(r.k) + '</span>' +
          '<span class="lp-pane__v">' + nl2br(r.v) + '</span></div>';
      }).join('');
      return '<div class="lp-pane' + (i === 0 ? ' is-on' : '') + '" data-i="' + i + '">' +
        '<figure class="lp-pane__media"><img src="' + esc(media) + '" alt="' + esc(p.name + ' ' + t.name + ' 사진') + '" loading="lazy" /></figure>' +
        '<div class="lp-pane__body">' +
          '<p class="lp-pane__name">' + esc(t.name) + '</p>' +
          (rows ? '<div class="lp-pane__rows">' + rows + '</div>' : '') +
          (t.note ? '<p class="lp-pane__note">' + nl2br(prose(t.note)) + '</p>' : '') +
          (p.tabs_cta ? '<a class="lp-btn lp-pane__btn" href="' + esc(t.href ? href(t.href) : (ctaHref(p) || '#contact')) + '">' + esc(p.tabs_cta) + icon('arrow') + '</a>' : '') +
        '</div>' +
      '</div>';
    }).join('');
    return '<section class="lp-sec lp-tabssec"><p class="lp-kicker">Check</p>' +
      '<h2 class="lp-h2">' + esc(p.tabs_title || '어느 쪽이신가요') + '</h2>' +
      (p.tabs_note ? '<p class="lp-body">' + nl2br(prose(p.tabs_note)) + '</p>' : '') +
      '<div class="lp-tabs"><div class="lp-tabs__head">' + head + '</div>' + panes + '</div>' +
    '</section>';
  }

  /* 일정표 — 왼쪽 시간표(시간·하는 일·담당) + 오른쪽 실사 사진 */
  function timelineHtml(p, opts) {
    if (!p.timeline.length) return '';
    var hasOwner = p.timeline.some(function (t) { return t.w; });
    var photo = p.timeline_image || p.trust_image || '';
    var src = mediaUrl(photo, opts) || assetUrl(p.theme, opts, p.example_photo);
    var rows = p.timeline.map(function (t) {
      return '<div class="lp-tl__row">' +
        '<div class="lp-tl__d">' + nl2br(t.d) + '</div>' +
        '<div class="lp-tl__c">' +
          (t.t ? '<p class="lp-tl__t">' + nl2br(t.t) + '</p>' : '') +
          (t.d2 ? '<p class="lp-tl__dsc">' + nl2br(prose(t.d2)) + '</p>' : '') +
        '</div>' +
        (hasOwner ? '<div class="lp-tl__w">' + esc(t.w || '·') + '</div>' : '') +
      '</div>';
    }).join('');
    return '<section class="lp-sec lp-tlsec"><p class="lp-kicker">Schedule</p>' +
      '<h2 class="lp-h2">' + esc(p.timeline_title) + '</h2>' +
      (p.timeline_note ? '<p class="lp-body">' + nl2br(prose(p.timeline_note)) + '</p>' : '') +
      '<div class="lp-tl2">' +
        '<div class="lp-tl">' + rows + '</div>' +
        '<figure class="lp-tl__media"><img src="' + esc(src) + '" alt="' + esc(p.name + ' 진행 사진') + '" loading="lazy" />' +
          '<figcaption>' + esc(p.timeline_caption || (photo ? '실제 진행 사진' : '예시 사진')) + '</figcaption></figure>' +
      '</div>' +
    '</section>';
  }

  /* 가격 섹션 제목 — 쇼케이스 제목과 겹치지 않게 업종에 맞춰 */
  var PRICE_TITLES = {
    '식당·카페': '가격', '뷰티·네일': '시술 가격', '병원·의원': '진료비',
    '쇼핑몰·제품': '상품 가격', '교육·클래스': '수강료', '전문직·상담': '상담·수임 비용',
    '운동·스튜디오': '수강료', '영상·숏폼 제작': '작업 비용', '펜션·숙소': '요금',
    '꽃집·플라워': '가격', '인테리어·시공': '공사 금액', '자동차·정비': '정비 비용',
    '자동차·중고차': '매물 가격', '자동차·수출': '수출 비용', '청소·이사·생활': '서비스 요금',
    '반려동물': '이용 요금', '사진관·웨딩': '촬영 비용', '여행·체험': '체험 요금'
  };
  function priceTitleOf(p) {
    var hit = '';
    Object.keys(PRICE_TITLES).forEach(function (k) { if (!hit && p.eyebrow.indexOf(k) > -1) hit = PRICE_TITLES[k]; });
    if (!hit) { var r = ruleFor(p); if (r) hit = r.price; }
    if (!hit) return '가격 안내';
    if (hit === p.menu_title) return '가격 안내';
    return hit;
  }

  /* 가격표 */
  function priceHtml(p) {
    if (!p.menu.length && !p.menu_note && !p.price_note) return '';
    var rows = p.menu.map(function (m, i) {
      var body = m.desc || m.note;
      return '<div class="lp-price__row">' +
        '<span class="lp-price__no">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
        '<p class="lp-price__n">' + nl2br(m.name) + '</p>' +
        '<p class="lp-price__p">' + (m.price ? esc(m.price) : '문의') + '</p>' +
        (body ? '<p class="lp-price__note">' + nl2br(prose(body)) + '</p>' : '') + '</div>';
    }).join('');
    return '<section class="lp-sec lp-pricesec" id="price"><p class="lp-kicker">Price</p>' +
      '<h2 class="lp-h2">' + esc(priceTitleOf(p)) + '</h2>' +
      (rows ? '<div class="lp-price">' + rows + '</div>' : '') +
      (p.price_note ? '<p class="lp-price-note">' + nl2br(p.price_note) + '</p>' : '') +
    '</section>';
  }

  /* FAQ — 접히는 질문 (landing-samples 의 자동 FAQ 주입을 막도록 lp-faq-sec 사용) */
  function faqHtml(p) {
    if (!p.faq.length) return '';
    return '<section class="lp-sec lp-faq-sec"><p class="lp-kicker">FAQ</p>' +
      '<h2 class="lp-h2">' + esc(p.faq_title) + '</h2><div class="lp-faq">' +
      p.faq.map(function (q) {
        return '<details><summary>' + nl2br(q.q) + '</summary>' +
          (q.a ? '<p class="lp-faq__a">' + nl2br(prose(q.a)) + '</p>' : '') + '</details>';
      }).join('') + '</div></section>';
  }

  /* 후기 */
  function reviewHtml(p, opts) {
    if (!p.quote.text) return '';
    if (layoutOf(p.theme) === 'review') return '';   /* 리뷰형은 히어로에 이미 크게 */
    var img = p.quote_image || p.trust_image || '';
    var fromCuts = !img && p.photos && p.photos.length;
    if (fromCuts) img = p.photos[0];
    var src = mediaUrl(img, opts) || assetUrl(p.theme, opts, p.example_photo);
    return '<section class="lp-sec lp-review"><p class="lp-kicker">Review</p>' +
      '<div class="lp-review__grid">' +
        '<figure class="lp-review__media"><img src="' + esc(src) + '" alt="' + esc(p.name + ' 이용 사진') + '" loading="lazy" />' +
          '<figcaption>' + esc((img && !fromCuts) ? '실제 이용 사진' : '예시 사진') + '</figcaption></figure>' +
        '<div class="lp-quote">' +
          '<span class="lp-quote-mark">“</span>' +
          '<p class="lp-quote-text">' + nl2br(prose(p.quote.text)) + '</p>' +
          (p.quote.from ? '<p class="lp-quote-from">— ' + esc(p.quote.from) + '</p>' : '') +
        '</div>' +
      '</div></section>';
  }

  function statsHtml(p) {
    if (!p.stats.length) return '';
    return '<div class="lp-stats">' + p.stats.map(function (s) {
      return '<div class="lp-stat"><b>' + esc(s.v) + '</b><span>' + esc(s.k) + '</span></div>';
    }).join('') + '</div>';
  }

  /* 업종별 '확인서' 표 (세탁·청소·정비 테마 전용) */
  function sheetHtml(p) {
    if (!p.features.length) return '';
    return '<div class="lp-sheet">' +
      '<div class="lp-sheet__head"><span>작업 확인서 · ' + esc((p.eyebrow || p.name).split('·')[0].trim()) + '</span><span>항목 / 상태</span></div>' +
      p.features.map(function (f) {
        return '<div class="lp-sheet__row"><div><p class="lp-sheet__t">' + nl2br(f.t) + '</p>' +
          (f.d ? '<p class="lp-sheet__d">' + nl2br(f.d) + '</p>' : '') + '</div>' +
          '<span class="lp-sheet__ok">완료 ✓</span></div>';
      }).join('') + '</div>';
  }

  function processHtml(p, opts) {
    if (!p.process_steps.length) return '';
    return '<section class="lp-sec lp-process"><p class="lp-kicker">Process</p><h2 class="lp-h2">' + esc(p.process_title) + '</h2>' +
      '<div class="lp-steps">' + p.process_steps.map(function (st, i) {
        return '<div class="lp-step">' +
          '<span class="lp-step__no">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
          '<div class="lp-step__body">' +
            (st.t ? '<p class="lp-step__t">' + nl2br(st.t) + '</p>' : '') +
            (st.d ? '<p class="lp-step__d">' + nl2br(st.d) + '</p>' : '') +
          '</div>' +
          (st.image ? '<figure class="lp-step__ph"><img src="' + esc(mediaUrl(st.image, opts)) + '" alt="' + esc(p.name) + ' ' + esc(st.t || '진행') + ' 사진" loading="lazy" /></figure>' : '') +
        '</div>';
      }).join('') + '</div>' +
      (p.process_note ? '<div class="lp-more">' + icon('clock') + '<span>' + esc(p.process_note) + '</span></div>' : '') +
    '</section>';
  }

  function carCasesHtml(p, opts) {
    if (!p.car_cases.length) return '';
    return '<section class="lp-sec lp-casesec"><p class="lp-kicker">Case</p><h2 class="lp-h2">사례 사진 4컷</h2>' +
      '<p class="lp-body">실제 매물을 같은 날 찍은 사진만 올립니다. 아직 없는 칸은 예시로 표시됩니다.</p>' +
      '<div class="lp-cases">' + p.car_cases.map(function (c) {
        var head = (c.title || c.price)
          ? '<div class="lp-case__head">' + (c.title ? '<b>' + esc(c.title) + '</b>' : '<span></span>') +
            (c.price ? '<span class="lp-case__price">' + esc(c.price) + '</span>' : '') + '</div>'
          : '';
        var grid = '<div class="lp-carcut">' + CAR_SLOTS.map(function (slot) {
          var src = mediaUrl(c.shots[slot.k], opts);
          var example = !src;
          if (!src) src = assetUrl(p.theme, opts);
          return '<figure class="lp-cut' + (example ? ' is-example' : '') + '" data-slot="' + slot.k + '">' +
            '<img src="' + esc(src) + '" alt="' + esc(p.name) + ' ' + esc(slot.label) + ' 사진" loading="lazy" style="object-position:' + esc(CAR_POS[slot.k]) + '" />' +
            '<figcaption class="lp-cut__label">' + esc(slot.label) + (example ? '<span class="lp-cut__ex">예시</span>' : '') + '</figcaption>' +
          '</figure>';
        }).join('') + '</div>';
        return '<div class="lp-case">' + head + grid +
          (c.note ? '<p class="lp-case__note">' + nl2br(c.note) + '</p>' : '') + '</div>';
      }).join('') + '</div></section>';
  }

  function infoHtml(p, tel) {
    var title = (p.place.online_only && !p.place.address) ? '이용 안내' : '오시는 길과 시간';
    var h = '<section class="lp-sec lp-infosec" id="info"><p class="lp-kicker">Info</p><h2 class="lp-h2">' + title + '</h2><div class="lp-info">';
    if (p.place.online_only) {
      h += '<div class="lp-info-row"><span class="lp-info-ic">' + icon('pin') + '</span><div><p class="lp-info-k">영업 방식</p>' +
        '<p class="lp-info-v">온라인으로만 운영합니다</p><p class="lp-info-n">주문·문의는 아래 연락처로 주세요.</p></div></div>';
    } else if (p.place.address) {
      var mapQ = (p.name ? p.name + ' ' : '') + p.place.address;
      h += '<div class="lp-info-row"><span class="lp-info-ic">' + icon('pin') + '</span><div><p class="lp-info-k">주소</p>' +
        '<p class="lp-info-v">' + nl2br(p.place.address) + '</p>' +
        (p.place.note ? '<p class="lp-info-n">' + nl2br(p.place.note) + '</p>' : '') + '</div></div>' +
        '<div class="lp-info-row"><span class="lp-info-ic">' + icon('arrow') + '</span><div><p class="lp-info-k">길 찾기</p>' +
        '<a class="lp-info-v" href="https://map.naver.com/p/search/' + encodeURIComponent(mapQ) + '" target="_blank" rel="noopener">' + esc(p.name) + ' · 네이버 지도에서 보기 →</a></div></div>';
    }
    if (p.place.hours) {
      h += '<div class="lp-info-row"><span class="lp-info-ic">' + icon('clock') + '</span><div><p class="lp-info-k">여는 시간</p>' +
        '<p class="lp-info-v">' + nl2br(p.place.hours) + '</p></div></div>';
    }
    if (p.contact.phone || p.contact.detail) {
      h += '<div class="lp-info-row"><span class="lp-info-ic">' + icon('phone') + '</span><div><p class="lp-info-k">연락처</p>' +
        (p.contact.phone ? '<p class="lp-info-v"><a href="' + esc(tel) + '">' + esc(p.contact.phone) + '</a></p>' : '') +
        (p.contact.detail ? '<p class="lp-info-n">' + nl2br(p.contact.detail) + '</p>' : '') + '</div></div>';
    }
    return h + '</div></section>';
  }

  function closeHtml(p, link, tel) {
    var secondary = tel
      ? '<a class="lp-btn lp-btn--ghost" href="' + esc(tel) + '">' + icon('phone') + '전화하기</a>'
      : (p.place.address ? '<a class="lp-btn lp-btn--ghost" href="#info">오시는 길</a>' : '');
    var rows = [];
    if (p.place.online_only) rows.push({ k: '진행 방식', v: '온라인' });
    else if (p.place.address) rows.push({ k: '주소', v: p.place.address });
    if (p.place.hours) rows.push({ k: '운영 시간', v: p.place.hours });
    if (p.contact.detail) rows.push({ k: '문의', v: p.contact.detail });
    else if (p.contact.phone) rows.push({ k: '전화', v: p.contact.phone });
    if (p.trust_caption) rows.push({ k: '안내', v: p.trust_caption });
    else if (p.place.note) rows.push({ k: '기타', v: p.place.note });
    var table = rows.map(function (r) {
      return '<div class="lp-close__row"><span>' + esc(r.k) + '</span><b>' + nl2br(r.v) + '</b></div>';
    }).join('');
    return '<section class="lp-close" id="contact">' +
      '<div class="lp-close__in">' +
        '<div class="lp-close__left">' +
          '<p class="lp-close__kick">Contact</p>' +
          '<p class="lp-close-t">' + esc(p.name) + '<br>지금 문의해 주세요</p>' +
          (p.contact.phone ? '<p class="lp-close__tel"><a href="' + esc(tel) + '">' + esc(p.contact.phone) + '</a></p>' : '') +
          '<div class="lp-cta2">' +
            '<a class="lp-btn" href="' + esc(link || (tel || '#info')) + '">' + esc(ctaLabel(p)) + icon('arrow') + '</a>' +
            secondary +
          '</div>' +
        '</div>' +
        (table ? '<div class="lp-close__right">' + table + '</div>' : '') +
      '</div></section>';
  }

  function footHtml(p) {
    return '<footer class="lp-foot"><b>' + esc(p.name) + '</b>' +
      (p.contact.phone ? '<span>' + esc(p.contact.phone) + '</span>' : '') +
      (p.place.address ? '<span>' + esc(p.place.address) + '</span>' : '') +
      '<span class="made">made with 숨 · 숏폼레시피 스튜디오</span></footer>';
  }

  function fabHtml(p, link, tel) {
    var isKakao = /kakao|카톡|카카오/i.test(p.cta.kind + ' ' + p.cta.label + ' ' + p.cta.href);
    var h = '<div class="lp-fab">';
    if (isKakao && p.cta.href) {
      h += '<a class="lp-fab__k" href="' + esc(link) + '" target="_blank" rel="noopener" aria-label="카카오톡 문의">' + icon('talk') + '<span>카톡</span></a>';
    } else if (tel) {
      h += '<a class="lp-fab__k" href="' + esc(tel) + '" aria-label="전화 문의">' + icon('phone') + '<span>전화</span></a>';
    }
    h += '<button id="lpTop" type="button" aria-label="맨 위로" onclick="window.scrollTo({top:0,behavior:\'smooth\'})">' + icon('top') + '<span>TOP</span></button>';
    return h + '</div>';
  }

  function barHtml(p, link, tel) {
    return '<div class="lp-bar"><div class="lp-bar-in">' +
      '<span class="lp-bar-name">' + esc(p.name) + '</span>' +
      (tel ? '<a class="lp-btn lp-bar-call" href="' + esc(tel) + '">' + icon('phone') + '전화</a>' : '') +
      '<a class="lp-btn lp-bar-cta" href="' + esc(link || (tel || '#contact')) + '">' + esc(ctaLabel(p)) + icon('arrow') + '</a>' +
      '</div></div>';
  }

  /* ── 본문 조립 ───────────────────────────────────────────── */
  function bodyHtml(raw, opts) {
    var p = normalize(raw);
    var link = ctaHref(p);
    var tel = telOf(p);
    var photo = photoOf(p, opts);
    var layout = layoutOfP(p);
    var secs = [];
    var hero = heroHtml(p, photo, link, tel, opts);
    if (p.deliver.title || p.deliver.items.length) secs.push(deliverHtml(p));
    if (p.stats.length && layout !== 'metrics_grid') secs.push('<div class="lp-statsec">' + statsHtml(p) + '</div>');
    if (layout === 'metrics_grid') secs.push(metricsStripHtml(p, opts));
    secs.push(storyHtml(p));
    if (layout === 'checklist' && p.features.length) secs.push('<section class="lp-sec lp-sheetsec">' + sheetHtml(p) + '</section>');
    secs.push(showcaseHtml(p, opts));
    secs.push(problemsHtml(p));
    if (p.compare_show !== false) secs.push(compareHtml(p, link));
    secs.push(promiseHtml(p));
    secs.push(promiseStepsHtml(p));
    secs.push(optionsHtml(p));
    secs.push(tabsHtml(p, opts));
    if (layout === 'zigzag') {
      secs.push(zzTimelineHtml(p));
    } else {
      secs.push(timelineHtml(p, opts));
    }
    secs.push(processHtml(p, opts));
    secs.push(priceHtml(p));
    secs.push(reviewHtml(p, opts));
    secs.push(carCasesHtml(p, opts));
    if (layout === 'zigzag') secs.push(zzGalleryHtml(p, opts));
    secs.push(mindHtml(p, link));
    secs.push(faqHtml(p));
    secs.push(infoHtml(p, tel));
    secs.push(closeHtml(p, link, tel));
    secs.push(footHtml(p));
    return '<div class="lp lp--' + layout + (p.sales ? ' lp--sales' : '') + '" data-theme="' + p.theme + '" id="top">' +
      openBar(p) + progressHtml() + topBarHtml(p, link, tel) + hero +
      '<div class="lp-wrap">' + secs.join('') + '</div>' +
      fabHtml(p, link, tel) + barHtml(p, link, tel) + '</div>';
  }

  /* <title> — 태그라인을 글자 수로 뚝 자르지 않고,
     문장/쉼표 경계에서 끊어 읽히게 만듭니다. */
  function metaTitle(raw) {
    var p = normalize(raw);
    var tag = S(p.tagline).replace(/\s*\n+\s*/g, ' ').replace(/\s+/g, ' ').trim();
    if (tag.length > 64) {
      var head = tag.slice(0, 64);
      var cut = Math.max(head.lastIndexOf('.'), head.lastIndexOf('?'), head.lastIndexOf('!'), head.lastIndexOf(','));
      if (cut > 16) tag = head.slice(0, cut + 1).trim();
      else {
        var sp = head.lastIndexOf(' ');
        tag = (sp > 16 ? head.slice(0, sp) : head).trim();
      }
    }
    return p.name + (tag ? ' · ' + tag : '');
  }

  function docHtml(raw, opts) {
    opts = opts || {};
    var p = normalize(raw);
    var title = metaTitle(p);
    var desc = (p.tagline || p.story.body || p.name).replace(/\n+/g, ' ').slice(0, 150);
    var themeColor = pageBg(p);
    var links = fontLinks(p).map(function (u) {
      return '<link rel="stylesheet" href="' + u + '" />';
    }).join('\n');
    return '<!DOCTYPE html>\n<html lang="ko">\n<head>\n<meta charset="utf-8" />\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />\n' +
      '<title>' + esc(title) + '</title>\n' +
      '<meta name="description" content="' + esc(desc) + '" />\n' +
      '<meta name="theme-color" content="' + themeColor + '" />\n' +
      '<meta property="og:title" content="' + esc(title) + '" />\n' +
      '<meta property="og:description" content="' + esc(desc) + '" />\n' +
      '<meta property="og:type" content="website" />\n' +
      '<meta name="format-detection" content="telephone=no" />\n' +
      (opts.noindex ? '<meta name="robots" content="noindex" />\n' : '') +
      '<link rel="preconnect" href="https://fonts.googleapis.com" />\n' +
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n' +
      '<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />\n' +
      '<link rel="preconnect" href="https://hangeul.pstatic.net" crossorigin />\n' +
      '<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css" />\n' +
      links + '\n' +
      '<style>\n' + css() + '\n</style>\n' +
      (opts.mini ? miniCss() : '') +
      '</head>\n<body class="lp" data-theme="' + p.theme + '" style="background:' + themeColor + '">\n' +
      bodyHtml(p, { baseUrl: opts.baseUrl || location.href }) +
      (opts.mini ? '' : '\n<script>try{(' + scrolltelling.toString() + ')(document)}catch(e){}</script>') +
      '\n</body>\n</html>';
  }

  /* 작은 미리보기(썸네일)용 축소 스타일 —
     카드 높이를 네비 + 히어로가 딱 채우고, 대표 사진이 글·버튼 아래에서
     항상 보이게(잘리거나 밀리지 않게) 잡습니다. */
  function miniCss() {
    return '<style>' +
      'body.lp{padding-bottom:0!important;display:flex!important;flex-direction:column!important;height:100vh!important;overflow:hidden!important}' +
      '.lp .lp-open,.lp .lp-fab,.lp .lp-bar,.lp .lp-top,.lp .lp-prog,.lp .lp-nav__menu,.lp .lp-hero__side,.lp .lp-poster__chips,.lp .lp-foot{display:none!important}' +
      '.lp .lp-wrap{padding:0 14px!important}' +
      '.lp .lp-hd{display:flex!important;flex-direction:column!important;height:100vh!important;flex:1 1 auto!important}' +
      '.lp .lp-nav{padding:6px 0 5px!important;grid-template-columns:1fr auto!important}' +
      '.lp .lp-nav__brand{font-size:8.6px!important;letter-spacing:.16em!important}' +
      '.lp .lp-nav__cta{font-size:8px!important;border-bottom:0!important}' +
      '.lp .lp-hero{padding:8px 0 6px!important}' +
      '.lp .lp-eyebrow{font-size:6.8px!important;line-height:1.15!important;letter-spacing:.1em!important}' +
      '.lp .lp-h1{font-size:14px!important;line-height:1.26!important;letter-spacing:-.03em!important}' +
      '.lp .lp-hero__lead{font-size:9px!important;line-height:1.55!important;margin-top:5px!important;display:-webkit-box!important;-webkit-line-clamp:1!important;-webkit-box-orient:vertical!important;overflow:hidden!important}' +
      '.lp .lp-hero__meta{display:none!important}' +
      '.lp .lp-hero__quote{font-size:9px!important;line-height:1.5!important;margin-top:5px!important}' +
      '.lp .lp-hero-cta{margin-top:0!important;gap:5px!important}' +
      '.lp .lp-btn{padding:6px 10px!important;font-size:8.6px!important;gap:4px!important}' +
      '.lp .lp-btn svg{width:9px!important;height:9px!important}' +
      '.lp .lp-hero-cta .lp-btn--ghost{display:none!important}' +
      '.lp .lp-heroimg{margin:10px calc(50% - 50vw) 0!important}' +
      '.lp .lp-photo-tag{display:none!important}' +
      '.lp .lp-sec{padding:12px 0!important}' +
      '.lp .lp-h2{font-size:11px!important}' +
      '.lp .lp-kicker{font-size:6.4px!important}' +
      '.lp .lp-hero--art{min-height:0!important;flex:1 1 auto!important;display:flex!important;flex-direction:column!important;' +
      '  justify-content:flex-start!important;overflow:hidden!important}' +
      '.lp .lp-hero--art .lp-hero__in{order:1!important;flex:0 0 auto!important;height:auto!important;max-height:none!important;max-width:none!important;margin:0!important;' +
      '  padding:7px 14px 5px!important;overflow:hidden!important}' +
      '.lp .lp-hero--art .lp-h1{margin-top:5px!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important}' +
      '.lp .lp-hero--art .lp-hero__quote{display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important}' +
      '.lp .lp-hero--art .lp-hero__lead{-webkit-line-clamp:1!important}' +
      '.lp .lp-hero--art .lp-hero__from{display:none!important}' +
      '.lp .lp-hero--art .lp-hero__foot{margin-top:6px!important}' +
      '.lp .lp-hero--art .lp-heroimg{position:relative!important;inset:auto!important;order:2!important;flex:1 1 34%!important;' +
      '  height:auto!important;min-height:48px!important;margin:0!important;width:100%!important}' +
      '.lp .lp-hero--art .lp-heroimg img{height:100%!important;width:100%!important;object-fit:cover!important}' +
      '.lp .lp-hero--art .lp-hero__scrim,.lp .lp-hero__badge{display:none!important}' +
      /* 사진 배치 변형: 썸네일에서는 대표 컷 하나가 남는 높이를 채웁니다 */
      '.lp .lp-clg__shot--b,.lp .lp-clg__shot--c,.lp .lp-mg__strip,.lp .lp-mg__nums,' +
      '.lp .lp-zz__idx,.lp .lp-zzrows,.lp .lp-zzstrip,.lp .lp-zzgal{display:none!important}' +
      '.lp .lp-hero--clg,.lp .lp-hero--mg,.lp .lp-hero--zz{padding:8px 0 0!important;flex:1 1 auto!important;' +
      '  display:flex!important;flex-direction:column!important;min-height:0!important}' +
      '.lp .lp-clg,.lp .lp-mg,.lp .lp-zz{flex:1 1 auto!important;min-height:0!important;display:flex!important;' +
      '  flex-direction:column!important;gap:6px!important;padding-top:2px!important}' +
      '.lp .lp-clg__txt,.lp .lp-mg__txt,.lp .lp-zz__txt{flex:0 0 auto!important}' +
      '.lp .lp-clg__art,.lp .lp-mg__hero,.lp .lp-zz__hero{flex:1 1 auto!important;min-height:56px!important;' +
      '  aspect-ratio:auto!important;margin:6px 0 0!important;display:flex!important;overflow:hidden!important;border-radius:0!important}' +
      '.lp .lp-clg__shot--a{flex:1 1 auto!important;aspect-ratio:auto!important;height:100%!important;position:relative!important}' +
      '.lp .lp-clg__shot--a img,.lp .lp-mg__hero img,.lp .lp-zz__hero img{height:100%!important;width:100%!important;object-fit:cover!important}' +
      '.lp .lp-mg__hero figcaption,.lp .lp-zz__hero figcaption{display:none!important}' +
      '</style>';
  }

  /* ── 9단계 답변 → page_data 초안 ────────────────────────── */
  /* 업종 예시에서 같은 이름의 설명을 찾아 빈 설명을 채웁니다. */
  function exampleDescOf(cat, name) {
    var list = MENU_EXAMPLES[cat] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].name === S(name).trim()) return list[i].desc || '';
    }
    return '';
  }

  /* 업종 기본 FAQ + 페이지에 있는 값으로 만든 질문(가격·연락처) */
  function autoFaqFor(page, cat) {
    var out = [];
    (FAQ_PRESETS[cat] || FAQ_FALLBACK).forEach(function (q) {
      out.push({ q: q.q, a: q.a });
    });
    var priced = (page.menu || []).filter(function (m) { return m.name && m.price; });
    if (priced.length) {
      var list = priced.slice(0, 3).map(function (m) { return m.name + ' ' + m.price; }).join(', ');
      out.push({
        q: '가격은 어떻게 되나요?',
        a: list + '입니다.\n페이지 위 가격표에서 한 번에 보실 수 있습니다.'
      });
    }
    var ctaLabel = (page.cta && page.cta.label) || '문의';
    if (page.contact && page.contact.phone) {
      out.push({
        q: '문의는 어떻게 하나요?',
        a: '전화 ' + page.contact.phone + '로 하시면 됩니다.\n페이지 아래 ' + ctaLabel + ' 버튼으로도 바로 이어집니다.'
      });
    } else if (page.cta && page.cta.href) {
      out.push({
        q: '문의는 어떻게 하나요?',
        a: '페이지 아래 ' + ctaLabel + ' 버튼을 눌러 주세요.\n궁금한 점을 함께 적어 보내 주시면 순서대로 알려 드립니다.'
      });
    }
    return out.slice(0, 7);
  }

  function pageDataFromBrief(brief) {
    var b = O(brief);
    var cat = S(b.category).trim();
    var preset = CATEGORY_PRESETS[cat] || null;
    var theme = themeOf(b.theme || (preset && preset.theme) || 'cream');
    var menu = A(b.menu).map(function (m) {
      m = O(m);
      var nm = S(m.name).trim();
      return { name: nm, price: S(m.price).trim(), desc: S(m.desc || m.description).trim() || exampleDescOf(cat, nm) };
    }).filter(function (m) { return m.name; });
    var ctaType = S(b.cta_type).trim() || '문의하기';
    var ctaValue = S(b.cta_value).trim();
    var kind = /^0\d/.test(ctaValue.replace(/-/g, '')) ? 'phone'
      : (S(b.cta_kind).trim() || (/kakao|pf\.kakao/.test(ctaValue) ? 'kakao' : (/^@/.test(ctaValue) ? 'link' : 'link')));
    var page = {
      version: 1,
      name: S(b.name).trim() || '우리 가게',
      industry: cat,
      eyebrow: [S(b.area).trim(), S(b.category).trim()].filter(Boolean).join(' · ') || S(b.category).trim(),
      tagline: S(b.tagline).trim(),
      theme: theme,
      hero_image: S(b.hero_image).trim(),
      trust_image: S(b.trust_image).trim(),
      trust_caption: S(b.trust_caption).trim(),
      process_title: S(b.process_title).trim() || '진행 절차',
      process_note: S(b.process_note).trim(),
      process_steps: A(b.process_steps).map(function (st) {
        st = O(st);
        return { t: S(st.t || st.title).trim(), d: S(st.d || st.text).trim(), image: S(st.image).trim() };
      }).filter(function (st) { return st.t || st.d || st.image; }).slice(0, 6),
      car_cases: A(b.car_cases).map(function (c) {
        c = O(c);
        var src = O(c.shots);
        var shots = {};
        CAR_SLOTS.forEach(function (slot) { shots[slot.k] = S(src[slot.k]).trim(); });
        return { title: S(c.title).trim(), price: S(c.price).trim(), note: S(c.note).trim(), shots: shots };
      }),
      story: {
        title: b.no_differentiator ? '우리 가게 이야기' : '우리가 이렇게 하는 이유',
        body: b.no_differentiator ? (S(b.tagline).trim() || '') : S(b.differentiator).trim()
      },
      features: (preset ? preset.features : []).slice(0, 3),
      menu: menu.slice(0, 4),
      menu_note: b.price_on_request ? '가격은 상담 후에 알려 드려요' : '',
      menu_title: MENU_TITLES[S(b.category).trim()] || '대표 메뉴와 가격',
      quote: b.no_quote ? { text: '', from: '' } : { text: S(b.quote).trim(), from: S(b.quote_from).trim() },
      cta: { label: ctaType, href: ctaValue, kind: kind },
      layout: isVariant(S(b.layout).trim()) ? S(b.layout).trim() : '',
      compare_show: compareShowOf(b),
      place: {
        address: b.online_only ? '' : S(b.place_address).trim(),
        hours: b.hours_note ? '' : S(b.hours).trim(),
        note: b.hours_note ? '시간은 문의로 안내해요' : '',
        online_only: !!b.online_only
      },
      contact: { phone: S(b.phone).trim(), detail: S(b.contact_detail).trim() },
      promise: S(b.promise).trim(),
      options: A(b.options),
      timeline: A(b.timeline),
      faq: A(b.faq)
    };

    /* ── 자동으로 채우는 세 블록 (2026-12-09) ───────────────────
       대표님이 넣은 값이 있으면 그대로 두고, 비어 있을 때만 넣습니다. */
    var steps = A(b.promise_steps).map(function (x) {
      x = O(x);
      return { t: S(x.t || x.title || x.name).trim(), d: S(x.d || x.text || x.desc).trim() };
    }).filter(function (x) { return x.t || x.d; });
    if (!steps.length) steps = (PROMISE_PRESETS[cat] || []).slice();
    page.promise_steps = steps.slice(0, 4);
    page.promise_title = S(b.promise_title).trim() || '이렇게 진행합니다';
    page.promise_note = S(b.promise_note).trim();

    var faq = A(b.faq).map(function (q) {
      q = O(q);
      return { q: S(q.q || q.question || q.title).trim(), a: S(q.a || q.answer || q.d).trim() };
    }).filter(function (q) { return q.q; });
    page.faq = faq.length ? faq : autoFaqFor(page, cat);

    return page;
  }

  /* ── 스크롤텔링: 진행 바 · 미니 헤더 · 스크롤 리빌 ─────────────────
     lp.html 처럼 innerHTML 로 그리는 곳과, 다운로드한 한 장짜리 HTML
     (docHtml 이 끝에 끼워 넣는 스크립트)에서 모두 같은 함수를 씁니다. */
  /* 이 함수는 바깥 변수를 쓰지 않습니다.
     그래서 docHtml 이 이 함수의 소스를 그대로 페이지에 심어 씁니다
     (스튜디오 미리보기 iframe·내려받은 HTML 에는 LPRender 가 없기 때문). */
  function scrolltelling(root) {
    var SCT_RV = '.lp-hd,.lp-poster,.lp-wrap > .lp-sec,.lp-wrap > .lp-statsec,.lp-wrap > .lp-deliver-sec,.lp-close,' +
      '.lp-svc__item,.lp-zzrow,.lp-ps__card,.lp-step,.lp-price__row,.lp-opt,.lp-tl__row,' +
      '.lp-faq details,.lp-info-row,.lp-cmp__card,.lp-est__grp,.lp-close__row';
    var scope = (root && root.querySelector) ? root : document;
    var lp = scope.querySelector('.lp') || document.querySelector('.lp');
    if (!lp) return;
    var se = document.scrollingElement || document.documentElement;
    var prog = lp.querySelector('.lp-prog i');
    var topbar = lp.querySelector('.lp-top');
    var anchor = lp.querySelector('.lp-hero') || lp.querySelector('.lp-poster') || lp.querySelector('.lp-hd');

    function paint() {
      var y = se.scrollTop || window.pageYOffset || 0;
      var max = Math.max(1, se.scrollHeight - (window.innerHeight || se.clientHeight));
      var p = Math.min(1, Math.max(0, y / max));
      if (prog) prog.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (topbar) {
        var th = anchor ? Math.max(80, Math.min(420, anchor.offsetHeight * 0.55)) : 200;
        topbar.classList.toggle('is-on', y > th);
      }
    }

    var nodes = [];
    var io = null;
    function sweep() {}

    var reduce = false;
    try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}

    if (!reduce && 'IntersectionObserver' in window) {
      document.documentElement.classList.add('lpjs');
      nodes = [].slice.call(lp.querySelectorAll(SCT_RV));
      for (var i = 0; i < nodes.length; i++) nodes[i].setAttribute('data-rv', '');
      for (var j = 0; j < nodes.length; j++) {
        var el = nodes[j], pn = el.parentNode, idx = 0;
        if (pn && pn.children) {
          for (var k = 0; k < pn.children.length; k++) {
            if (pn.children[k] === el) break;
            if (pn.children[k].getAttribute && pn.children[k].getAttribute('data-rv') !== null) idx++;
          }
        }
        el.style.transitionDelay = (Math.min(idx, 5) * 70) + 'ms';
      }
      io = new IntersectionObserver(function (entries) {
        for (var n = 0; n < entries.length; n++) {
          if (!entries[n].isIntersecting) continue;
          entries[n].target.classList.add('is-in');
          io.unobserve(entries[n].target);
        }
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
      for (var m = 0; m < nodes.length; m++) io.observe(nodes[m]);
      /* 안전망 — 화면 안으로 들어온 요소는 IO 가 놓쳐도 바로 보이게 */
      sweep = function () {
        var vh = window.innerHeight || 800;
        for (var q = 0; q < nodes.length; q++) {
          var e2 = nodes[q];
          if (e2.classList.contains('is-in')) continue;
          var r = e2.getBoundingClientRect();
          if (r.top < vh * 0.96 && r.bottom > -8) e2.classList.add('is-in');
        }
      };
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      var run = function () { ticking = false; paint(); sweep(); };
      if (window.requestAnimationFrame) window.requestAnimationFrame(run);
      else setTimeout(run, 16);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', paint);
    paint();
    if (nodes.length) setTimeout(sweep, 80);

    /* 스티키 카드 스태킹 — 모바일에서 카드 묶음을 위에서 차곡차곡 쌓습니다.
       서비스·메뉴 · 약속 3단계 · 가격 옵션 · 사례 · 반영 전/후 카드가 모두 대상입니다.
       화면보다 긴 카드는 붙이면 아래가 가려지므로 그 카드만 흐르게 둡니다. */
    function stackFit() {
      var vh = window.innerHeight || 800;
      var narrow = true;
      try { narrow = window.matchMedia('(max-width:759px)').matches; } catch (e) {}
      var groups = lp.querySelectorAll('.lp-svc__list,.lp-zzrows,.lp-ps,.lp-opts,.lp-cases,.lp-cmp__pair');
      for (var i = 0; i < groups.length; i++) {
        var g = groups[i], kids = g.children;
        g.classList.remove('is-stack');
        for (var t = 0; t < kids.length; t++) kids[t].classList.remove('lp-nostack');
        if (!narrow || kids.length < 2) continue;
        for (var j = 0; j < kids.length; j++) {
          kids[j].style.setProperty('--lp-i', String(j));
          if (kids[j].offsetHeight > vh - 72) kids[j].classList.add('lp-nostack');
        }
        g.classList.add('is-stack');
      }
    }
    stackFit();
    window.addEventListener('resize', stackFit);
    /* 사진·글꼴이 늦게 와서 카드 높이가 바뀌는 경우를 한 번 더 잽니다 */
    window.addEventListener('load', stackFit);
    setTimeout(stackFit, 1200);

    /* ── 손·마우스 좌우 드래그 이용 전 / 이용 후 슬라이더 (2026-12-11)
       · 가로로 끌 때만 직접 움직입니다(세로 페이지 스크롤은 그대로)
       · 세로 스와이프는 건드리지 않습니다 — 7px 넘고 가로가 더 클 때만 시작
       · 손잡이는 button 이라 화살표·Home·End 키로도 움직입니다 */
    var bas = lp.querySelectorAll('.lp-ba');
    for (var bi = 0; bi < bas.length; bi++) {
      (function (ba) {
        var stage = ba.querySelector('.lp-ba__stage');
        var handle = ba.querySelector('.lp-ba__handle');
        if (!stage) return;
        var dragging = false, pending = false, sx = 0, sy = 0, ptype = 'mouse';
        function pct(clientX) {
          var r = stage.getBoundingClientRect();
          if (!r.width) return null;
          return Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100));
        }
        function paint(v) {
          stage.style.setProperty('--x', v.toFixed(2) + '%');
          if (!handle) return;
          handle.setAttribute('aria-valuenow', String(Math.round(v)));
          handle.setAttribute('aria-valuetext', '왼쪽 화면 ' + Math.round(v) + '퍼센트');
        }
        stage.addEventListener('pointerdown', function (e) {
          ptype = e.pointerType || 'mouse';
          sx = e.clientX; sy = e.clientY; pending = true;
          if (stage.setPointerCapture) { try { stage.setPointerCapture(e.pointerId); } catch (err) {} }
          /* 마우스는 누른 자리로 바로 이동하고, 손가락은 가로로 끌기 시작할 때만 */
          if (ptype === 'mouse') {
            dragging = true;
            stage.classList.add('is-drag');
            var p0 = pct(e.clientX);
            if (p0 !== null) paint(p0);
          }
        });
        stage.addEventListener('pointermove', function (e) {
          if (!pending) return;
          if (!dragging) {
            var dx = e.clientX - sx, dy = e.clientY - sy;
            if (Math.abs(dx) < 7 || Math.abs(dx) <= Math.abs(dy)) return;
            dragging = true;
            stage.classList.add('is-drag');
          }
          if (e.cancelable) e.preventDefault();
          var p = pct(e.clientX);
          if (p !== null) paint(p);
        });
        function end() {
          pending = false;
          if (!dragging) return;
          dragging = false;
          stage.classList.remove('is-drag');
        }
        window.addEventListener('pointerup', end);
        window.addEventListener('pointercancel', end);
        if (handle) {
          handle.addEventListener('keydown', function (e) {
            var now = parseFloat(handle.getAttribute('aria-valuenow')) || 50;
            var next = null;
            if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = now - 4;
            else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = now + 4;
            else if (e.key === 'Home') next = 4;
            else if (e.key === 'End') next = 96;
            if (next === null) return;
            e.preventDefault();
            paint(Math.max(4, Math.min(96, next)));
          });
        }
      })(bas[bi]);
    }

    /* ── 강조 밴드 : 고객 속마음 체크 → 01·02·03 카드 → CTA 순차 점등 (2026-12-11) */
    var minds = lp.querySelectorAll('.lp-mind');
    for (var mi = 0; mi < minds.length; mi++) {
      (function (band) {
        var checks = [].slice.call(band.querySelectorAll('.lp-mind__check'));
        var cards = [].slice.call(band.querySelectorAll('.lp-mind__card'));
        var cta = band.querySelector('.lp-mind__cta');
        var all = checks.concat(cards);
        function lightAll() {
          for (var i = 0; i < all.length; i++) all[i].classList.add('is-on');
          if (cta) cta.classList.add('is-on');
        }
        if (reduce || !('IntersectionObserver' in window)) { lightAll(); return; }
        band.classList.add('lp-mind--anim');
        function lightSeq(list, step, start, done) {
          for (var i = 0; i < list.length; i++) {
            (function (el, n) {
              window.setTimeout(function () { el.classList.add('is-on'); }, start + n * step);
            })(list[i], i);
          }
          if (done) window.setTimeout(done, start + Math.max(0, list.length - 1) * step + 60);
        }
        var cList = band.querySelector('.lp-mind__checks');
        if (cList && checks.length) {
          var ioC = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) {
              if (!entries[i].isIntersecting) continue;
              ioC.unobserve(entries[i].target);
              lightSeq(checks, 200, 60);
            }
          }, { threshold: 0.45 });
          ioC.observe(cList);
        }
        var sList = band.querySelector('.lp-mind__steps');
        if (sList && cards.length) {
          var ioS = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) {
              if (!entries[i].isIntersecting) continue;
              ioS.unobserve(entries[i].target);
              lightSeq(cards, 300, 80, function () {
                if (cta) cta.classList.add('is-on');
              });
            }
          }, { threshold: 0.25, rootMargin: '0px 0px -8% 0px' });
          ioS.observe(sList);
        }
      })(minds[mi]);
    }
  }

  return {
    THEMES: THEMES,
    LAYOUT_VARIANTS: LAYOUT_VARIANTS,
    CATEGORY_PRESETS: CATEGORY_PRESETS,
    MENU_EXAMPLES: MENU_EXAMPLES,
    PROMISE_PRESETS: PROMISE_PRESETS,
    FAQ_PRESETS: FAQ_PRESETS,
    CAR_SLOTS: CAR_SLOTS,
    CAR_POS: CAR_POS,
    LP_CATS: LP_CATS,
    examplePhotoUrl: function (theme, opts) { return assetUrl(theme, opts); },
    CTA_TYPES: CTA_TYPES,
    MENU_TITLES: MENU_TITLES,
    NAV_WORDS: NAV_WORDS,
    normalize: normalize,
    compareShowOf: compareShowOf,
    themeOf: themeOf,
    layoutOf: layoutOf,
    layoutOfP: layoutOfP,
    fontHref: fontHref,
    fontLinks: fontLinks,
    pageBg: pageBg,
    css: css,
    bodyHtml: bodyHtml,
    docHtml: docHtml,
    scrolltelling: scrolltelling,
    metaTitle: metaTitle,
    pageDataFromBrief: pageDataFromBrief,
    esc: esc,
    href: href,
    prose: prose
  };
})();
