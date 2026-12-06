/* ─────────────────────────────────────────────────────────────
   숏폼레시피 스튜디오 — 업종별 후킹문구 330선 라이브러리
   ─────────────────────────────────────────────────────────────
   · 11개 업종 칩 필터 + 키워드 검색
   · 카드에서 [복사] / [이 후킹으로 기획안 시작]
   · 업종별 '터지는 공식' + 업종 무관 6공식 + 4대 후킹 법칙
   ───────────────────────────────────────────────────────────── */
window.HookLibrary = (function () {
  'use strict';

  var DATA = window.HOOKS330 || { industries: [], universal: [] };
  var INDS = DATA.industries || [];
  var state = { cat: '전체', q: '' };
  var bound = false;

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function S(v) { return v == null ? '' : String(v); }
  function A(v) { return Array.isArray(v) ? v : (v == null || v === '' ? [] : [v]); }
  function ui() { return window.StudioUI || {}; }
  function toast(msg, opts) { if (ui().toast) ui().toast(msg, opts); }
  function slot(t) { return (window.HookKit ? window.HookKit.highlight(t) : esc(t)); }
  function norm(v) { return S(v).toLowerCase().replace(/\s+/g, ''); }

  function allHooks() {
    var out = [];
    INDS.forEach(function (ind) {
      A(ind.hooks).forEach(function (h) {
        out.push({ n: h.n, t: h.t, ind: ind });
      });
    });
    return out;
  }
  var ALL = allHooks();

  function filtered() {
    var q = norm(state.q);
    return ALL.filter(function (h) {
      if (state.cat !== '전체' && h.ind.name !== state.cat) return false;
      if (!q) return true;
      return norm(h.t + ' ' + h.ind.name).indexOf(q) >= 0;
    });
  }
  function indByName(name) {
    for (var i = 0; i < INDS.length; i++) if (INDS[i].name === name) return INDS[i];
    return null;
  }

  function chips() {
    var total = ALL.length;
    var html = '<button class="hook-chip' + (state.cat === '전체' ? ' is-on' : '') + '" data-hk-cat="전체">전체<span>' + total + '</span></button>';
    return html + INDS.map(function (ind) {
      return '<button class="hook-chip' + (state.cat === ind.name ? ' is-on' : '') + '" data-hk-cat="' + esc(ind.name) + '">' +
        '<span class="hook-chip__e">' + esc(ind.emoji || '') + '</span>' + esc(ind.name) +
        '<span>' + A(ind.hooks).length + '</span></button>';
    }).join('');
  }

  function card(h) {
    return '<article class="hook-card">' +
      '<div class="hook-card__top">' +
        '<span class="hook-card__no">' + String(h.n).padStart(3, '0') + '</span>' +
        '<span class="hook-card__ind">' + esc(h.ind.emoji || '') + ' ' + esc(h.ind.name) + '</span>' +
      '</div>' +
      '<p class="hook-card__t">' + slot(h.t) + '</p>' +
      '<div class="hook-card__foot">' +
        '<button type="button" class="btn btn--line btn--sm" data-hk-copy="' + h.n + '">복사</button>' +
        '<button type="button" class="btn btn--soft btn--sm" data-hk-start="' + h.n + '">이 후킹으로 기획안 시작 →</button>' +
      '</div>' +
    '</article>';
  }

  function gridHtml() {
    var list = filtered();
    if (!list.length) {
      return '<div class="empty"><div class="empty__icon">🔍</div>조건에 맞는 후킹 문구가 없어요.<br>검색어를 줄이거나 다른 업종을 골라 보세요.</div>';
    }
    return '<div class="hook-grid">' + list.map(card).join('') + '</div>';
  }

  function formulaHtml(ind) {
    if (!ind) {
      return '<div class="hook-formulas"><p class="hook-formulas__t">업종을 고르면 그 업종에서 터진 공식을 같이 보여 드려요</p>' +
        '<div class="hook-formulas__row">' + INDS.slice(0, 6).map(function (i) {
          return '<span class="hook-formula hook-formula--ghost">' + esc(i.emoji) + ' ' + esc(i.name) + '</span>';
        }).join('') + '</div></div>';
    }
    return '<div class="hook-formulas">' +
      '<p class="hook-formulas__t">' + esc(ind.emoji) + ' <b>' + esc(ind.name) + '</b>에서 터진 공식 <span>· ' + esc(ind.sub) + '</span></p>' +
      '<div class="hook-formulas__row">' + A(ind.formulas).map(function (f) {
        return '<span class="hook-formula">' + esc(f) + '</span>';
      }).join('') + '</div></div>';
  }

  function lawsHtml() {
    var laws = A(DATA.laws), th = A(DATA.theories);
    return '<details class="hook-laws">' +
      '<summary><b>뇌를 멈추게 하는 4대 후킹 법칙</b><span>결론부터 · 고정관념 · 손실 회피 · 대상 저격</span></summary>' +
      '<div class="hook-laws__body">' +
        '<div class="hook-laws__grid">' + laws.map(function (l) {
          return '<div class="hook-law"><p class="hook-law__t"><span>' + esc(l.k) + '</span>' + esc(l.t) + '</p>' +
            '<p class="hook-law__d">' + esc(l.d) + '</p>' +
            '<p class="hook-law__f">틀 · ' + esc(l.f) + '</p>' +
            '<p class="hook-law__e">예 · “' + esc(l.e) + '”</p></div>';
        }).join('') + '</div>' +
        (th.length ? '<p class="hook-laws__sub">왜 붙잡히는가</p><div class="hook-laws__grid hook-laws__grid--theory">' +
          th.map(function (x) {
            return '<div class="hook-law hook-law--theory"><p class="hook-law__t">' + esc(x.t) + '</p>' +
              '<p class="hook-law__d">' + esc(x.d) + '</p><p class="hook-law__f">쓰는 법 · ' + esc(x.u) + '</p></div>';
          }).join('') + '</div>' : '') +
        (A(DATA.oneCut).length ? '<p class="hook-laws__sub">최종 검수 · 1초 컷 5</p><ol class="hook-laws__cut">' +
          A(DATA.oneCut).map(function (x) { return '<li>' + esc(x.t) + '</li>'; }).join('') + '</ol>' : '') +
      '</div></details>';
  }

  function universalHtml() {
    var u = A(DATA.universal);
    if (!u.length) return '';
    return '<div class="hook-univ"><p class="hook-univ__t">업종 상관없이 통하는 6공식</p>' +
      '<div class="hook-univ__row">' + u.map(function (x, i) {
        return '<div class="hook-univ__item"><b>' + (i + 1) + '</b><span><i>' + esc(x.t) + '</i>' + esc(x.d) + '</span></div>';
      }).join('') + '</div></div>';
  }

  /* 라이브러리 탭 — 후킹 문구 330선 / 콘텐츠 주제 100선 (topic-library.js 도 같이 씁니다) */
  function tabsHtml(active) {
    return '<div class="lib-tabs" role="tablist" aria-label="기획 라이브러리">' +
      '<button type="button" role="tab" class="lib-tab' + (active === 'hooks' ? ' is-on' : '') + '" data-lib-tab="hooks" aria-selected="' + (active === 'hooks') + '">후킹 문구 330선</button>' +
      '<button type="button" role="tab" class="lib-tab' + (active === 'topics' ? ' is-on' : '') + '" data-lib-tab="topics" aria-selected="' + (active === 'topics') + '">콘텐츠 주제 100선</button>' +
    '</div>';
  }
  window.SfrLibTabs = tabsHtml;

  function render() {
    var main = document.getElementById('main');
    if (!main) return;
    if (ui().setCrumbs) ui().setCrumbs(['후킹문구 330선 · 콘텐츠 주제 100선']);
    if (ui().setNav) ui().setNav('hooks');
    if (ui().setTopCount) ui().setTopCount('후킹 ' + ALL.length + '선');

    var ind = state.cat === '전체' ? null : indByName(state.cat);
    main.innerHTML = '<div class="wrap hook-wrap">' +
      tabsHtml('hooks') +
      '<div class="detail__head">' +
        '<div style="min-width:0">' +
          '<h1 class="detail__title">🎯 업종별 후킹문구 330선</h1>' +
          '<p class="detail__sub"><span class="pill pill--soft">11개 업종 × 30개</span>' +
            '<span>' + ALL.length + '개 문구 · [대괄호]만 우리 것으로 바꾸면 바로 씁니다</span></p>' +
        '</div>' +
        '<button class="btn btn--primary" data-hk-start-random="1">랜덤 3개 복사</button>' +
      '</div>' +

      '<div class="hook-note">' +
        '<b>첫 1초, 화면 큰 자막으로.</b> 후킹 문구는 캡션보다 첫 화면 자막일 때 제일 세요. ' +
        '<b>[지역]·[메뉴]·[숫자]</b>를 우리 가게 것으로 바꾸고, 같은 영상에 2~3개를 바꿔 올려 반응 좋은 쪽을 남기세요.' +
      '</div>' +

      universalHtml() +

      '<div class="hook-toolbar">' +
        '<label class="hook-search">' +
          '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="11" cy="11" r="6.4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
          '<input id="hk-q" type="search" value="' + esc(state.q) + '" placeholder="문구 검색 (예: 저장, 가격, 후회, 3가지)" autocomplete="off" />' +
        '</label>' +
        '<span class="hook-count" id="hk-count">' + filtered().length + '개</span>' +
      '</div>' +

      '<div class="hook-chips">' + chips() + '</div>' +
      formulaHtml(ind) +

      '<div id="hk-grid-host">' + gridHtml() + '</div>' +

      lawsHtml() +

      '<p class="hint" style="margin-top:16px">문구는 우리 가게 이름·지역·숫자로 바꿔 쓰는 뼈대입니다 · 의료·법률·금융은 효과를 단정하는 표현을 빼고 광고 규정을 확인하세요</p>' +
    '</div>';

    bind();
    window.scrollTo({ top: 0 });
  }

  function renderGrid() {
    var host = document.getElementById('hk-grid-host');
    if (host) host.innerHTML = gridHtml();
    var c = document.getElementById('hk-count');
    if (c) c.textContent = filtered().length + '개';
  }

  function byN(n) {
    for (var i = 0; i < ALL.length; i++) if (String(ALL[i].n) === String(n)) return ALL[i];
    return null;
  }

  function copyLocal(text) {
    var done = function () { toast('복사했어요 · [대괄호]만 우리 것으로 바꿔 보세요'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(); });
    } else fallback();
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.focus(); ta.select();
        document.execCommand('copy'); document.body.removeChild(ta);
        done();
      } catch (e) { toast('복사가 막혔어요 · 문구를 직접 선택해 주세요', { warn: true }); }
    }
  }

  function bind() {
    if (bound) return;
    bound = true;
    var main = document.getElementById('main');
    if (!main) return;

    main.addEventListener('click', function (e) {
      var tab = e.target.closest('[data-lib-tab]');
      if (tab) {
        if (tab.getAttribute('data-lib-tab') === 'topics' && window.TopicLibrary) window.TopicLibrary.render();
        else render();
        return;
      }
      var cat = e.target.closest('[data-hk-cat]');
      if (cat) {
        state.cat = cat.getAttribute('data-hk-cat');
        render();
        return;
      }
      var cp = e.target.closest('[data-hk-copy]');
      if (cp) {
        var h = byN(cp.getAttribute('data-hk-copy'));
        if (h) copyLocal(h.t);
        return;
      }
      var st = e.target.closest('[data-hk-start]');
      if (st) {
        var hh = byN(st.getAttribute('data-hk-start'));
        if (!hh) return;
        if (window.StudioStartFromHook) window.StudioStartFromHook(hh.t, hh.ind);
        else toast('기획안 화면을 불러오지 못했어요 · 새로고침해 주세요', { warn: true });
        return;
      }
      if (e.target.closest('[data-hk-start-random]')) {
        var pool = filtered();
        var pick = [];
        for (var i = 0; i < 3 && pool.length; i++) pick.push(pool[Math.floor(Math.random() * pool.length)]);
        var seen = {};
        var uniq = pick.filter(function (p) { if (seen[p.n]) return false; seen[p.n] = 1; return true; });
        copyLocal(uniq.map(function (p) { return p.t; }).join('\n'));
        return;
      }
    });

    main.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'hk-q') {
        state.q = e.target.value;
        renderGrid();
      }
    });
    main.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && e.target && e.target.id === 'hk-q' && state.q) {
        e.target.value = ''; state.q = ''; renderGrid();
      }
    });
  }

  return { render: render, copy: copyLocal };
})();
