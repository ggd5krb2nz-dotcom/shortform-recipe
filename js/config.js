/* ─────────────────────────────────────────────────────────────
   숏폼레시피 스튜디오 — 연결 설정
   ─────────────────────────────────────────────────────────────
   합동 비서실(pickle-office)과 같은 Supabase 프로젝트를 씁니다.
   · SUPABASE_URL / SUPABASE_ANON_KEY : 프로젝트 주소와 publishable 키
   · TABLE        : 기획안 테이블 (supabase_setup.sql 기본값: reel_plans)
   · AUTH_KEY     : 브라우저에 저장되는 로그인 세션 이름
                    합동 비서실과 같은 값을 써서, 한 번 로그인하면
                    같은 오리진(ggd5krb2nz-dotcom.github.io)의 두 앱이
                    로그인 상태를 함께 씁니다.

   ※ publishable(anon) 키는 공개되어도 되는 키입니다.
     실제 접근 제어는 Supabase 테이블 RLS 정책이 담당합니다.
   ───────────────────────────────────────────────────────────── */

window.STUDIO_CONFIG = {
  SUPABASE_URL: "https://ehhuplgtmjhqlzqbjput.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_ZI6Rmcw0GgwDtPjH8nUJgg_8NSZCtjl",
  TABLE: "reel_plans",
  AUTH_KEY: "pickle-office.auth.v1"
};
/* ══════════════════════════════════════════════════════════════
   프리미엄 레이어 v2 — config.js 맨 끝에 통째로 붙여넣으세요
   · 15개 테마 (새로 3개: 아뜰리에 아이보리 / 누아르 샴페인 / 세이지 스파)
   · 테마마다 요즘 쓰는 폰트를 제목에 짝지어 넣습니다
   · 업종에 맞는 예시 사진을 테마마다 지정합니다
   · landing-render.js 는 건드리지 않습니다
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.__lpPremium) return;

  function patchPremium(R) {
    if (!R || !R.THEMES || typeof R.css !== 'function' || typeof R.docHtml !== 'function') return false;
    if (R.__premiumPatched) return true;
    R.__premiumPatched = 1;
    window.__lpPremium = 1;
/* ══ 프리미엄 레이어 v2 — 여기서부터 끝까지 통째로 붙여넣으세요 ══ */

  var PRETENDARD = '"Pretendard","Pretendard Variable",-apple-system,"Apple SD Gothic Neo",sans-serif';

  var FONTS = {
    editorial: { title: '"Cormorant Garamond","Noto Serif KR","Nanum Myeongjo",Georgia,serif', gf: 'Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Noto+Serif+KR:wght@400;500;600' },
    bodoni:    { title: '"Bodoni Moda","Noto Serif KR",Georgia,serif', gf: 'Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;1,6..96,400' },
    hahmlet:   { title: '"Hahmlet","Noto Serif KR",serif', gf: 'Hahmlet:wght@400;500;600;700' },
    gowun:     { title: '"Gowun Batang","Noto Serif KR",serif', gf: 'Gowun+Batang:wght@400;700' },
    pretendard:{ title: PRETENDARD, gf: '' },
    plex:      { title: '"IBM Plex Sans KR","Pretendard",sans-serif', gf: 'IBM+Plex+Sans+KR:wght@400;500;600' },
    marcellus: { title: '"Marcellus","Noto Serif KR",serif', gf: 'Marcellus&family=Noto+Serif+KR:wght@400;500' }
  };

  var THEME_FONT = {
    cream: 'editorial', rose: 'bodoni', clean: 'plex', dark: 'marcellus',
    cafe: 'hahmlet', interior: 'pretendard', clinic: 'pretendard', lawyer: 'bodoni',
    exportcar: 'plex', flower: 'gowun', stay: 'hahmlet', academy: 'marcellus',
    atelier: 'editorial', noir: 'bodoni', sage: 'gowun'
  };

  var THEME_PHOTO = {
    cream: 'pilates', rose: 'nail', clean: 'laundry', dark: 'frame09', cafe: 'cafe',
    interior: 'interior', clinic: 'clinic', lawyer: 'lawyer', exportcar: 'exportcar',
    flower: 'flower', stay: 'stay', academy: 'academy',
    atelier: 'flower', noir: 'cafe', sage: 'pilates'
  };

  var NEW_THEMES = {
    atelier: { label: '아뜰리에 아이보리', note: '아이보리·먹색 · 편집숍·공방·갤러리', serif: true, layout: 'editorial', bg: '#FCFAF6', swatch: ['#FCFAF6', '#2B2823', '#A8865C'] },
    noir:    { label: '누아르 샴페인', note: '미드나잇·샴페인골드 · 다이닝·바·하이엔드', serif: true, layout: 'studio', bg: '#0B0B0E', swatch: ['#0B0B0E', '#E8DCC0', '#8E7642'] },
    sage:    { label: '세이지 스파', note: '오프화이트·딥그린 · 웰니스·스파·요가', serif: true, layout: 'still', bg: '#F7F8F5', swatch: ['#F7F8F5', '#2A3B32', '#93A88F'] }
  };
  Object.keys(NEW_THEMES).forEach(function (k) { if (!R.THEMES[k]) R.THEMES[k] = NEW_THEMES[k]; });

  var TOKENS = [
    '[data-theme="atelier"]{--bg:#FCFAF6;--card:#FFFFFF;--ink:#24211C;--muted:#736C61;--accent:#A8865C;--accent-ink:#FFFDF8;--line:#EAE3D7;--soft:#F6F1E8;--radius:2px;--gold:#A8865C;--scrim:20,18,14}',
    '[data-theme="noir"]{--bg:#0B0B0E;--card:#141419;--ink:#EFE9DC;--muted:#9C958A;--accent:#E8DCC0;--accent-ink:#12121A;--line:#26262E;--soft:#17171D;--radius:0px;--gold:#8E7642;--scrim:6,6,10}',
    '[data-theme="sage"]{--bg:#F7F8F5;--card:#FFFFFF;--ink:#20291F;--muted:#66705F;--accent:#2A3B32;--accent-ink:#F7F8F5;--line:#DFE4DA;--soft:#EFF2EC;--radius:14px;--scrim:30,42,35}',

    '.lp--editorial[data-theme="atelier"] .lp-hero{padding:88px 0 56px}',
    '.lp--editorial[data-theme="atelier"] .lp-eyebrow{font-size:10px;letter-spacing:.42em;color:var(--accent)}',
    '.lp--editorial[data-theme="atelier"] .lp-name{font-size:56px;line-height:1.14;letter-spacing:-.02em}',
    '.lp--editorial[data-theme="atelier"] .lp-tag{font-size:18px;line-height:1.9;color:var(--muted);margin-top:20px}',
    '.lp--editorial[data-theme="atelier"] .lp-sec{padding:46px 0}',
    '.lp--editorial[data-theme="atelier"] .lp-kicker{letter-spacing:.38em;font-size:9.5px;color:var(--accent)}',
    '.lp--editorial[data-theme="atelier"] .lp-h2{font-size:31px;line-height:1.42}',
    '.lp--editorial[data-theme="atelier"] .lp-feats,.lp--editorial[data-theme="atelier"] .lp-menu{border-top:1px solid var(--ink)}',
    '.lp--editorial[data-theme="atelier"] .lp-quote{background:transparent;border:0;border-left:1px solid var(--accent);border-radius:0;padding:6px 0 6px 28px}',
    '.lp--editorial[data-theme="atelier"] .lp-quote-text{font-size:27px;line-height:1.66;font-style:italic}',

    '.lp--studio[data-theme="noir"] .lp-hero{padding:80px 0 54px}',
    '.lp--studio[data-theme="noir"] .lp-eyebrow{font-size:9.5px;letter-spacing:.44em;color:var(--accent);opacity:.9}',
    '.lp--studio[data-theme="noir"] .lp-name{font-size:60px;line-height:1.1;letter-spacing:-.01em;color:var(--ink)}',
    '.lp--studio[data-theme="noir"] .lp-tag{font-size:17px;line-height:1.95;color:var(--muted)}',
    '.lp--studio[data-theme="noir"] .lp-sec{padding:44px 0}',
    '.lp--studio[data-theme="noir"] .lp-kicker{color:var(--gold);letter-spacing:.4em;font-size:9.5px}',
    '.lp--studio[data-theme="noir"] .lp-h2{font-size:33px;line-height:1.36}',
    '.lp--studio[data-theme="noir"] .lp-feats,.lp--studio[data-theme="noir"] .lp-menu{border-top:1px solid rgba(232,220,192,.28)}',
    '.lp--studio[data-theme="noir"] .lp-feat-no{color:var(--gold);font-size:10px;letter-spacing:.24em}',
    '.lp--studio[data-theme="noir"] .lp-menu-row{border-bottom:1px solid rgba(232,220,192,.12)}',
    '.lp--studio[data-theme="noir"] .lp-quote{background:linear-gradient(160deg,#16161C,#0E0E13);border:1px solid rgba(232,220,192,.24);border-radius:0;padding:36px 30px}',
    '.lp--studio[data-theme="noir"] .lp-quote-mark{color:var(--gold);opacity:.75}',
    '.lp--studio[data-theme="noir"] .lp-btn{background:var(--accent);color:var(--accent-ink);border-radius:0;letter-spacing:.08em;font-weight:600}',
    '.lp--studio[data-theme="noir"] .lp-btn--ghost{background:transparent;color:var(--accent);border-color:rgba(232,220,192,.42);border-radius:0}',
    '.lp--studio[data-theme="noir"] .lp-close{background:#101015;border:1px solid rgba(232,220,192,.24);border-radius:0}',
    '.lp--studio[data-theme="noir"] .lp-bar{background:rgba(11,11,14,.92);border-top:1px solid rgba(232,220,192,.18)}',
    '.lp--studio[data-theme="noir"] .lp-chip{background:transparent;border-color:rgba(232,220,192,.3);color:var(--accent)}',

    '.lp--still[data-theme="sage"] .lp-hero{padding:84px 0 52px;text-align:center}',
    '.lp--still[data-theme="sage"] .lp-hero-cta,.lp--still[data-theme="sage"] .lp-chips{justify-content:center}',
    '.lp--still[data-theme="sage"] .lp-eyebrow{font-size:10px;letter-spacing:.4em;color:var(--accent)}',
    '.lp--still[data-theme="sage"] .lp-name{font-size:50px;line-height:1.26}',
    '.lp--still[data-theme="sage"] .lp-tag{font-size:17.5px;line-height:2;color:var(--muted)}',
    '.lp--still[data-theme="sage"] .lp-sec{padding:48px 0}',
    '.lp--still[data-theme="sage"] .lp-kicker{letter-spacing:.36em;font-size:9.5px;color:var(--accent)}',
    '.lp--still[data-theme="sage"] .lp-h2{font-size:29px;line-height:1.48}',
    '.lp--still[data-theme="sage"] .lp-feat{border:0;background:transparent;padding:21px 0;border-bottom:1px solid var(--line)}',
    '.lp--still[data-theme="sage"] .lp-quote{background:var(--soft);border:0;border-radius:20px;padding:34px 28px;text-align:center}',
    '.lp--still[data-theme="sage"] .lp-quote-text{font-size:25px;line-height:1.74}'
  ];

  var POLISH = [
    '.lp-hero{padding:74px 0 48px}', '.lp-sec{padding:36px 0}', '.lp-wrap{padding:0 26px}',
    '.lp-hero::after{left:26px;right:26px}',
    '.lp-name{font-size:48px;line-height:1.18;letter-spacing:-.04em}',
    '.lp-h2{font-size:25px;line-height:1.42;letter-spacing:-.028em}',
    '.lp-tag{font-size:18px;line-height:1.75;margin-top:16px}',
    '.lp-eyebrow{font-size:11px;letter-spacing:.16em;font-weight:700}',
    '.lp-kicker{font-size:10.5px;letter-spacing:.24em}',
    '.lp-feat-no{font-size:11px;letter-spacing:.12em}',
    '.lp-card{border-radius:var(--radius);box-shadow:none}',
    '.lp-chip{border-radius:999px;padding:6px 13px;font-size:12.2px;letter-spacing:.01em}',
    '.lp-quote{border-radius:var(--radius)}',
    '.lp-quote-text{font-size:22px;line-height:1.64;letter-spacing:-.018em}',
    '.lp-menu-row{padding:16px 0}',
    '.lp-menu-name{font-weight:700;letter-spacing:-.02em}',
    '.lp-menu-price{font-variant-numeric:tabular-nums;letter-spacing:-.02em}',
    '.lp-btn{padding:15px 24px;font-size:15px;font-weight:700;letter-spacing:-.01em;transition:transform .14s,box-shadow .16s,opacity .14s}',
    '.lp-btn:hover{transform:translateY(-1px)}',
    '.lp-heroimg{border-radius:var(--radius);margin-top:30px}',
    '.lp-trust{border-radius:var(--radius)}',
    '.lp-stat b{font-size:23px;letter-spacing:-.035em}',
    '.lp-stat span{font-size:11.8px;line-height:1.5}',
    '.lp-bar{backdrop-filter:blur(14px) saturate(1.15)}',
    '@media (max-width:560px){.lp-hero{padding:50px 0 36px}.lp-name{font-size:36px;line-height:1.22}.lp-h2{font-size:22px}.lp-tag{font-size:16.5px;line-height:1.78}.lp-wrap{padding:0 20px}.lp-sec{padding:30px 0}.lp-quote-text{font-size:19px}.lp-btn{padding:14px 20px}}'
  ];

  var fontRules = Object.keys(THEME_FONT).map(function (k) {
    var f = FONTS[THEME_FONT[k]];
    if (!f) return '';
    return '[data-theme="' + k + '"] .lp-name,[data-theme="' + k + '"] .lp-h2,[data-theme="' + k + '"] .lp-quote-text,[data-theme="' + k + '"] .lp-stat b{font-family:' + f.title + '}';
  }).filter(Boolean);

  var baseCss = R.css;
  R.css = function () {
    return baseCss.apply(R, arguments) + '\n' + TOKENS.join('\n') + '\n' + fontRules.join('\n') + '\n' + POLISH.join('\n');
  };

  var baseFont = R.fontHref;
  if (typeof baseFont === 'function') {
    R.fontHref = function (name) {
      var f = FONTS[THEME_FONT[name]];
      if (f && f.gf) return 'https://fonts.googleapis.com/css2?family=' + f.gf + '&display=swap';
      return baseFont.apply(R, arguments);
    };
  }

  var basePhoto = R.examplePhotoUrl;
  if (typeof basePhoto === 'function') {
    R.examplePhotoUrl = function (theme, opts, key) {
      var t = R.themeOf ? R.themeOf(theme) : theme;
      var mapped = THEME_PHOTO[t];
      if (mapped) {
        var p = 'assets/lp/' + mapped + '.jpg';
        if (opts && opts.baseUrl) { try { return new URL(p, opts.baseUrl).href; } catch (e) {} }
        return p;
      }
      return basePhoto.apply(R, arguments);
    };
  }

  var baseDoc = R.docHtml;
  if (typeof baseDoc === 'function') {
    R.docHtml = function (raw, opts) {
      var html = baseDoc.apply(R, arguments);
      var f = FONTS[THEME_FONT[raw && raw.theme]];
      if (f && f.gf) {
        var href = 'https://fonts.googleapis.com/css2?family=' + f.gf + '&display=swap';
        if (html.indexOf(href) < 0) html = html.replace('</head>', '<link rel="stylesheet" href="' + href + '" />\n</head>');
      }
      return html;
    };
  }

    return true;
  }

  /* landing-render.js 가 window.LPRender 를 세우는 순간 바로 붙입니다.
     그래서 뒤에 실행되는 landing.js·lp.html 이 이미 새 테마를 봅니다. */
  var _lp = window.LPRender;
  try {
    Object.defineProperty(window, 'LPRender', {
      configurable: true,
      enumerable: true,
      get: function () { return _lp; },
      set: function (v) { _lp = v; try { patchPremium(v); } catch (e) {} }
    });
    if (_lp) patchPremium(_lp);
  } catch (e) {
    /* defineProperty 가 막힌 환경이면 잠시 기다렸다가 붙입니다 */
    if (patchPremium(_lp)) return;
    var n = 0;
    var iv = setInterval(function () {
      if (patchPremium(window.LPRender) || ++n > 900) clearInterval(iv);
    }, 16);
  }
})();
/* ══ VER 17 · config.js 맨 끝에 붙여넣기 ══ */
(function () {
  var VER = 17;
  if ((window.__lphVer || 0) >= VER) return;
  function attach(R) {
    if (!R || R.__lphHeroV17) return;
    R.__lphHeroV17 = 1;
    window.__lphVer = VER;
  var S = '.lp[data-theme] ';

  var HERO_CSS = [
    '@media (min-width:900px){',

    /* 사진이 첫 화면 전체를 덮음 */
    S + '.lp-poster{min-height:100vh;min-height:100svh;align-items:flex-end;border-radius:0}',
    S + '.lp-poster__img{object-position:50% 46%}',
    S + '.lp-poster__in{padding-top:132px;padding-bottom:124px;max-width:1120px}',

    /* 어떤 테마든 사진이 살아남고 글씨만 읽히게 */
    S + '.lp-poster::after{background:linear-gradient(180deg,',
    ' rgba(9,8,7,.06) 0%,rgba(9,8,7,.12) 22%,rgba(9,8,7,.40) 42%,',
    ' rgba(9,8,7,.64) 58%,rgba(9,8,7,.82) 76%,rgba(9,8,7,.93) 100%)}',
    S + '.lp-poster--editorial::after,' + S + '.lp-poster--review::after{background:linear-gradient(180deg,',
    ' rgba(9,8,7,.06) 0%,rgba(9,8,7,.12) 22%,rgba(9,8,7,.42) 42%,',
    ' rgba(9,8,7,.66) 58%,rgba(9,8,7,.84) 76%,rgba(9,8,7,.94) 100%)}',
    /* 글씨가 놓이는 왼쪽 아래를 한 번 더 눌러 줌 */
    S + '.lp-poster__in{position:relative}',
    S + '.lp-poster__in::before{content:"";position:absolute;left:-8%;bottom:-6%;width:86%;height:82%;',
    ' z-index:-1;pointer-events:none;background:radial-gradient(58% 62% at 8% 100%,',
    ' rgba(9,8,7,.44) 0%,rgba(9,8,7,.24) 46%,rgba(9,8,7,0) 78%)}',

    /* 사진 위 글씨는 흰색 */
    S + '.lp-poster .lp-poster__eyebrow{color:rgba(255,255,255,.84)!important;text-shadow:0 1px 14px rgba(0,0,0,.5)}',
    /* 청소·세탁 테마는 흰 배지라 글씨를 어둡게 되돌림 */
    S + '.lp-poster--checklist .lp-poster__eyebrow{color:#0E1B2E!important;background:#fff!important;',
    ' text-shadow:none!important}',
    S + '.lp-poster .lp-poster__name{color:#fff!important;text-shadow:0 2px 28px rgba(0,0,0,.55)}',
    S + '.lp-poster .lp-poster__brand{color:#fff!important;text-shadow:0 2px 28px rgba(0,0,0,.55)}',
    S + '.lp-poster .lp-poster__quote{color:#fff!important;text-shadow:0 2px 28px rgba(0,0,0,.55)}',
    S + '.lp-poster .lp-poster__from{color:rgba(255,255,255,.82)!important}',
    S + '.lp-poster .lp-poster__tag{color:rgba(255,255,255,.95)!important;text-shadow:0 1px 18px rgba(0,0,0,.55)}',

    /* 칩·보조 버튼도 사진 위에서 보이게 */
    S + '.lp-poster .lp-poster__chip{color:#fff!important;background:rgba(255,255,255,.16)!important;',
    ' border-color:rgba(255,255,255,.44)!important;backdrop-filter:blur(3px)}',
    S + '.lp-poster .lp-poster__cta .lp-btn--ghost{background:rgba(255,255,255,.14)!important;',
    ' color:#fff!important;border-color:rgba(255,255,255,.52)!important;backdrop-filter:blur(3px)}',
    S + '.lp-poster .lp-poster__ex{background:rgba(0,0,0,.45);color:#fff}',

    /* 글자 크기 — 큰 화면에 맞게 */
    S + '.lp-poster .lp-poster__name{font-size:clamp(40px,4.5vw,66px);line-height:1.14}',
    S + '.lp-poster .lp-poster__tag{font-size:clamp(15px,1.3vw,20px);line-height:1.68;max-width:34em}',

    /* 아래로 이어지는 느낌 */
    S + '.lp-poster::before{content:"";position:absolute;left:50%;bottom:22px;width:15px;height:15px;',
    ' margin-left:-7px;z-index:3;border-left:2px solid rgba(255,255,255,.7);',
    ' border-bottom:2px solid rgba(255,255,255,.7);transform:rotate(-45deg);',
    ' animation:lphNudge 1.9s ease-in-out infinite;pointer-events:none}',
    S + '.lp-poster--checklist::before,' + S + '.lp-poster--firm::before{display:none}',

    '}',
    '@keyframes lphNudge{0%,100%{opacity:.3;transform:rotate(-45deg) translate(0,0)}',
    ' 50%{opacity:.9;transform:rotate(-45deg) translate(-4px,4px)}}'
  ].join('');

  /* ① lp.html 처럼 R.css() 를 직접 부르는 화면 */
  var origCss = R.css;
  R.css = function () { return origCss.apply(R, arguments) + HERO_CSS; };

  /* ② docHtml() 이 만든 문서에도 같은 CSS 를 넣음 */
  var origDoc = R.docHtml;
  R.docHtml = function () {
    var html = origDoc.apply(R, arguments);
    if (html.indexOf('__lphHero') > -1) return html;
    var tag = '<style id="__lphHero">' + HERO_CSS + '</style>';
    return html.indexOf('</head>') > -1
      ? html.replace('</head>', tag + '\n</head>')
      : html + tag;
  };

  /* ③ 이미 그려진 화면이 있으면 스타일 한 번 갱신 */
  function refresh() {
    try {
      var styles = document.querySelectorAll('style');
      for (var i = 0; i < styles.length; i++) {
        if (styles[i].id === '__lphHero') return;
        if (styles[i].textContent.indexOf('.lp-poster') > -1) {
          var add = document.createElement('style');
          add.id = '__lphHero';
          add.textContent = HERO_CSS;
          styles[i].parentNode.insertBefore(add, styles[i].nextSibling);
          return;
        }
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(refresh, 60); });
  } else {
    setTimeout(refresh, 60);
  }

  }
  /* config.js의 기존 프리미엄 setter를 체이닝해 렌더러가 준비될 때 붙인다 */
  var prev = Object.getOwnPropertyDescriptor(window, "LPRender");
  var current = window.LPRender;
  Object.defineProperty(window, "LPRender", {
    configurable: true,
    enumerable: prev ? prev.enumerable : true,
    get: function () { return prev && prev.get ? prev.get.call(window) : current; },
    set: function (v) {
      if (prev && prev.set) prev.set.call(window, v); else current = v;
      try { attach(v); } catch (e) {}
    }
  });
  if (current) attach(current);
})();
/* ═══════════════════════════════════════════════════════════════════
   숏폼레시피 랜딩 렌더 — 완성도 업그레이드 (VER 18)
   ─────────────────────────────────────────────────────────────────
   영상(REELPD) 랜딩처럼 보이도록 다듬습니다.
   · 상단 얇은 OPEN 안내 띠 (영업시간·상담 안내)
   · 메뉴를 카드 그리드로 (번호·이름·가격·설명, 큰 가격)
   · 큰 타이포 스토리 · 섹션 등장 애니메이션
   · 오른쪽 아래 떠 있는 카톡·TOP 버튼
   붙이는 곳: js/config.js 맨 끝 (VER 17 아래에 이어서)
   되돌리기: 이 블록을 지우면 끝.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  var VER = 18;
  if ((window.__lppVer || 0) >= VER) return;
  window.__lppVer = VER;

  var CSS = [
    /* ── 상단 OPEN 띠 ─────────────────────────────────────────── */
    '.lp-open{position:relative;z-index:5;background:#141210;color:rgba(255,255,255,.92);',
    ' font-size:12.2px;font-weight:650;letter-spacing:.01em;text-align:center;',
    ' padding:9px 16px;line-height:1.5}',
    '.lp-open b{color:#fff;font-weight:800}',
    '.lp-open span{display:inline-block;margin:0 7px;opacity:.5}',

    /* ── 메뉴 카드 그리드 ─────────────────────────────────────── */
    '.lp .lp-menu{display:grid;grid-template-columns:1fr;gap:12px;margin-top:22px;counter-reset:lpm}',
    '.lp .lp-menu-row{position:relative;display:grid;grid-template-columns:auto 1fr auto;',
    ' align-items:start;gap:4px 14px;padding:18px 20px;border:1px solid var(--line);',
    ' border-radius:16px;background:var(--card);border-bottom:1px solid var(--line);',
    ' transition:transform .16s ease,box-shadow .16s ease,border-color .16s ease}',
    '.lp .lp-menu-row:hover{transform:translateY(-2px);border-color:var(--accent);',
    ' box-shadow:0 12px 26px rgba(20,18,16,.09)}',
    '.lp .lp-menu-row::before{counter-increment:lpm;content:counter(lpm,decimal-leading-zero);',
    ' grid-row:1;font-size:11.5px;font-weight:800;color:var(--accent);letter-spacing:.06em;',
    ' padding-top:5px;opacity:.75}',
    '.lp .lp-menu-name{grid-row:1;grid-column:2;font-size:16.5px;font-weight:780;',
    ' letter-spacing:-.025em;line-height:1.4;margin:0}',
    '.lp .lp-menu-price{grid-row:1;grid-column:3;font-size:17px;font-weight:850;',
    ' color:var(--accent);white-space:nowrap;letter-spacing:-.02em;margin:0}',
    '.lp .lp-menu-note{grid-row:2;grid-column:2 / -1;font-size:12.8px;color:var(--muted);',
    ' line-height:1.66;margin:5px 0 0}',
    '@media (min-width:820px){.lp .lp-menu{grid-template-columns:1fr 1fr;gap:14px}}',

    /* ── 큰 타이포 스토리 ────────────────────────────────────── */
    '.lp .lp-sec>.lp-h2{letter-spacing:-.045em}',
    '@media (min-width:820px){.lp .lp-sec>.lp-h2{font-size:34px;line-height:1.28}}',
    '.lp .lp-body{font-size:15.2px;line-height:1.86;max-width:38em}',

    /* ── 섹션 등장 애니메이션 ────────────────────────────────── */
    '.lp-anim .lp-sec,.lp-anim .lp-fig,.lp-anim .lp-statsec{opacity:0;transform:translateY(16px);',
    ' transition:opacity .62s cubic-bezier(.22,.68,.28,1),transform .62s cubic-bezier(.22,.68,.28,1)}',
    '.lp-anim .lp-sec.is-in,.lp-anim .lp-fig.is-in,.lp-anim .lp-statsec.is-in{opacity:1;transform:none}',
    '@media (prefers-reduced-motion:reduce){.lp-anim .lp-sec,.lp-anim .lp-fig,.lp-anim .lp-statsec{',
    '  opacity:1;transform:none;transition:none}}',

    /* ── 떠 있는 버튼 ────────────────────────────────────────── */
    '.lp-fab{position:fixed;right:18px;bottom:96px;z-index:40;display:flex;flex-direction:column;gap:8px}',
    '.lp-fab a,.lp-fab button{display:grid;place-items:center;gap:3px;width:52px;height:52px;',
    ' border-radius:16px;border:1px solid rgba(20,18,16,.1);background:#fff;color:#2B2620;',
    ' font-size:10px;font-weight:800;text-decoration:none;cursor:pointer;',
    ' box-shadow:0 8px 22px rgba(20,18,16,.16);font-family:inherit;line-height:1;',
    ' transition:transform .14s ease,box-shadow .14s ease}',
    '.lp-fab a:active,.lp-fab button:active{transform:scale(.94)}',
    '.lp-fab .lp-fab__k{background:#FEE500;color:#3C1E1E;border-color:#F2D900}',
    '.lp-fab svg{width:19px;height:19px;display:block}',
    '.lp-fab #lpTop{opacity:0;pointer-events:none;transition:opacity .2s ease,transform .14s ease}',
    '.lp-fab #lpTop.is-on{opacity:1;pointer-events:auto}',
    '@media (max-width:820px){.lp-fab{right:12px;bottom:92px}',
    '  .lp-fab a,.lp-fab button{width:46px;height:46px;border-radius:14px;font-size:9.5px}}',
    '@media print{.lp-fab,.lp-open{display:none!important}}'
  ].join('');

  var ICON_TALK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.9 8.9 0 0 1-3.9-.9L3 21l1.9-4.7a8.3 8.3 0 0 1-.9-3.8 8.4 8.4 0 0 1 8.4-8.4 8.4 8.4 0 0 1 8.6 7.4z"/></svg>';
  var ICON_TOP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  var ICON_PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.6 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.8.6a2 2 0 0 1 1.8 2.1z"/></svg>';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function S(v) { return v == null ? '' : String(v).trim(); }
  function O(v) { return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {}; }

  /* raw 가 정규화된 page 든 위저드 brief 든 시간·연락처를 꺼냅니다 */
  function infoOf(raw) {
    var r = O(raw);
    var place = O(r.place);
    var contact = O(r.contact);
    var cta = O(r.cta);
    return {
      name: S(r.name),
      hours: S(place.hours) || S(r.hours) || S(r.hours_note),
      note: S(place.note),
      phone: S(contact.phone) || S(r.phone),
      ctaHref: S(cta.href) || S(r.cta_value),
      ctaKind: S(cta.kind) || S(r.cta_type),
      ctaLabel: S(cta.label) || S(r.cta_label)
    };
  }

  function openBar(raw) {
    var i = infoOf(raw);
    var bits = [];
    if (i.hours) bits.push('<b>OPEN</b> ' + esc(i.hours));
    if (i.note) bits.push(esc(i.note));
    if (!bits.length) return '';
    return '<div class="lp-open">' + bits.join('<span>·</span>') + '</div>';
  }

  function telHref(phone) {
    var d = S(phone).replace(/[^0-9+]/g, '');
    return d ? 'tel:' + d : '';
  }

  function fabHtml(raw) {
    var i = infoOf(raw);
    var isKakao = /kakao|카톡|카카오/i.test(i.ctaKind + ' ' + i.ctaLabel + ' ' + i.ctaHref);
    var h = '<div class="lp-fab">';
    if (isKakao && i.ctaHref) {
      h += '<a class="lp-fab__k" href="' + esc(i.ctaHref) + '" target="_blank" rel="noopener" aria-label="카카오톡 문의">' +
        ICON_TALK + '<span>카톡</span></a>';
    } else if (i.phone) {
      h += '<a class="lp-fab__k" href="' + esc(telHref(i.phone)) + '" aria-label="전화 문의">' +
        ICON_PHONE + '<span>전화</span></a>';
    }
    h += '<button id="lpTop" type="button" aria-label="맨 위로">' + ICON_TOP + '<span>TOP</span></button>';
    return h + '</div>';
  }

  /* 섹션이 화면에 들어오면 살짝 떠오르게 */
  var RUNTIME = '<script>(function(){' +
    'if(window.__lppBoot){return}window.__lppBoot=1;' +
    'function go(){' +
    'var els=document.querySelectorAll(".lp .lp-sec,.lp .lp-fig,.lp .lp-statsec");' +
    'if(!els.length){return}' +
    'var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches;' +
    'if(reduce||!("IntersectionObserver" in window)){' +
    '  for(var i=0;i<els.length;i++){els[i].className+=" is-in"}return}' +
    'document.documentElement.className+=" lp-anim";' +
    'var io=new IntersectionObserver(function(es){' +
    '  for(var i=0;i<es.length;i++){if(es[i].isIntersecting){es[i].target.className+=" is-in";io.unobserve(es[i].target)}}' +
    '},{rootMargin:"0px 0px -12% 0px",threshold:0.06});' +
    'for(var k=0;k<els.length;k++){io.observe(els[k])}' +
    'var top=document.getElementById("lpTop");' +
    'if(top){top.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});' +
    '  var on=false;window.addEventListener("scroll",function(){' +
    '    var s=window.pageYOffset>520;if(s!==on){on=s;top.className=s?"is-on":""}' +
    '  },{passive:true})}' +
    '}' +
    'if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",go)}else{go()}' +
    '})();<\/script>';

  var R = window.LPRender;
  var tries = 0;

  function attach(Rr) {
    if (!Rr) return false;
    if (Rr.__lppV18) return true;
    Rr.__lppV18 = 1;

    /* ① CSS */
    var origCss = Rr.css;
    Rr.css = function () { return origCss.apply(Rr, arguments) + CSS; };

    /* ② bodyHtml — Open 띠 + 떠 있는 버튼을 끼워 넣음 */
    var origBody = Rr.bodyHtml;
    Rr.bodyHtml = function (raw, opts) {
      var out = origBody.apply(Rr, arguments);
      try {
        if (out.indexOf('lp-open') < 0) {
          var bar = openBar(raw);
          if (bar) out = out.replace('<div class="lp-wrap">', bar + '<div class="lp-wrap">');
        }
        if (out.indexOf('lp-fab') < 0) {
          out = out.replace('<div class="lp-bar">', fabHtml(raw) + '<div class="lp-bar">');
        }
      } catch (e) {}
      return out;
    };

    /* ③ docHtml — 같은 CSS·스크립트를 문서에 주입 */
    var origDoc = Rr.docHtml;
    Rr.docHtml = function () {
      var html = origDoc.apply(Rr, arguments);
      try {
        if (html.indexOf('__lppCss') < 0) {
          html = html.replace('</head>', '<style id="__lppCss">' + CSS + '</style>\n</head>');
        }
        if (html.indexOf('lpp-boot') < 0) {
          html = html.replace('</body>', RUNTIME + '\n</body>');
        }
      } catch (e) {}
      return html;
    };
    return true;
  }

  if (!attach(R)) {
    var iv = setInterval(function () {
      if (attach(window.LPRender) || ++tries > 900) clearInterval(iv);
    }, 16);
  }

  /* ④ 이미 그려진 화면에도 CSS·버튼 반영 */
  function enhance() {
    try {
      var hosted = document.querySelector('.lp');
      if (!hosted) return;
      if (!document.getElementById('__lppCss')) {
        var st = document.createElement('style');
        st.id = '__lppCss'; st.textContent = CSS;
        document.head.appendChild(st);
      }
      if (!hosted.querySelector('.lp-fab')) {
        var wrap = document.createElement('div');
        wrap.innerHTML = fabHtml(window.__lppRaw || {}) ;
        if (wrap.firstChild) hosted.appendChild(wrap.firstChild);
      }
      if (!document.getElementById('lpp-boot')) {
        var s = document.createElement('script');
        s.id = 'lpp-boot';
        s.textContent = RUNTIME.replace(/^<script>/, '').replace(/<\/script>$/, '');
        document.body.appendChild(s);
      }
    } catch (e) {}
  }
  var n = 0;
  (function tick() {
    enhance();
    if (++n < 40 && !document.getElementById('lpp-boot')) setTimeout(tick, 250);
  })();
})();
