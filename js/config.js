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
