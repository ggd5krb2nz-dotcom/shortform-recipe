/* ─────────────────────────────────────────────────────────────
   숏폼레시피 스튜디오 — 콘텐츠 주제 100선 라이브러리
   ─────────────────────────────────────────────────────────────
   · #hooks 화면 상단 탭(후킹 문구 330선 / 콘텐츠 주제 100선)에서 열립니다
   · 10개 업종 × 10개 주제 = 100개, 눈길(01~03) → 정들기(04~07) → 발걸음(08~10)
   · 주제를 누르면 #new 기획안 위자드의 주제 칸에 그대로 들어갑니다
   ───────────────────────────────────────────────────────────── */
window.TopicLibrary = (function () {
  'use strict';

  var DATA = window.SFR_TOPICS100 || { stages: [], industries: [] };
  var INDS = DATA.industries || [];
  var state = { ind: 'all' };   /* 'all' 이면 10개 업종 전부 */
  var bound = false;

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function ui() { return window.StudioUI || {}; }
  function toast(msg, opts) { if (ui().toast) ui().toast(msg, opts); }

  function total() {
    var n = 0;
    INDS.forEach(function (i) { n += (i.topics || []).length; });
    return n;
  }

  /* 01~03 눈길 · 04~07 정들기 · 08~10 발걸음 — 같은 순서를 세 곳에서 씁니다 */
  var STAGES = [
    { key: '눈길', from: 0, to: 3, role: '궁금해서 멈추게', mark: '01–03' },
    { key: '정들기', from: 3, to: 7, role: '사람과 기준이 보이게', mark: '04–07' },
    { key: '발걸음', from: 7, to: 10, role: '지금 올 이유를 만들어', mark: '08–10' }
  ];

  function tabsHtml() {
    if (window.SfrLibTabs) return window.SfrLibTabs('topics');
    return '<div class="lib-tabs" role="tablist">' +
      '<button class="lib-tab" role="tab" data-lib-tab="hooks">후킹 문구 330선</button>' +
      '<button class="lib-tab is-on" role="tab" data-lib-tab="topics">콘텐츠 주제 100선</button></div>';
  }

  function chips() {
    var html = '<button class="hook-chip' + (state.ind === 'all' ? ' is-on' : '') + '" data-tp-indi="all">' +
      '전체 업종<span>' + total() + '</span></button>';
    return html + INDS.map(function (ind) {
      return '<button class="hook-chip' + (state.ind === ind.id ? ' is-on' : '') + '" data-tp-indi="' + esc(ind.id) + '">' +
        esc(ind.name) + '<span>' + (ind.topics || []).length + '</span></button>';
    }).join('');
  }

  function card(ind, no, topic) {
    return '<button type="button" class="tp-card" data-topic-pick="' + esc(topic) + '"' +
        ' data-topic-ind="' + esc(ind.id) + '" data-topic-ind-name="' + esc(ind.name) + '">' +
      '<span class="tp-card__no">' + String(no).padStart(2, '0') + '</span>' +
      '<span class="tp-card__body">' +
        '<span class="tp-card__t">' + esc(topic) + '</span>' +
        '<span class="tp-card__go">기획안으로 →</span>' +
      '</span>' +
    '</button>';
  }

  function stageBlocks(ind) {
    return STAGES.map(function (st, si) {
      var items = (ind.topics || []).slice(st.from, st.to);
      if (!items.length) return '';
      return '<div class="tp-stage tp-stage--' + (si + 1) + '">' +
        '<div class="tp-stage__head">' +
          '<span class="tp-stage__dot" aria-hidden="true"></span>' +
          '<b>' + esc(st.key) + '</b>' +
          '<i>' + esc(st.mark) + '</i>' +
          '<em>' + esc(st.role) + '</em>' +
        '</div>' +
        items.map(function (t, i) { return card(ind, st.from + i + 1, t); }).join('') +
      '</div>';
    }).join('');
  }

  function industrySection(ind) {
    return '<section class="tp-ind" id="tp-ind-' + esc(ind.id) + '">' +
      '<div class="tp-ind__head">' +
        '<h2>' + esc(ind.name) + '</h2>' +
        '<span class="tp-ind__meta">10편 · 하루 1편이면 10일 한 바퀴</span>' +
      '</div>' +
      '<div class="tp-flow">' + stageBlocks(ind) + '</div>' +
    '</section>';
  }

  function bodyHtml() {
    var list = state.ind === 'all' ? INDS : INDS.filter(function (i) { return i.id === state.ind; });
    if (!list.length) return '<div class="empty"><div class="empty__icon">📚</div>업종을 찾지 못했어요.</div>';
    return list.map(industrySection).join('');
  }

  function render() {
    var main = document.getElementById('main');
    if (!main) return;
    if (ui().setCrumbs) ui().setCrumbs(['후킹문구 330선 · 콘텐츠 주제 100선']);
    if (ui().setNav) ui().setNav('hooks');
    if (ui().setTopCount) ui().setTopCount('주제 ' + total() + '선');

    main.innerHTML = '<div class="wrap tp-wrap">' +
      tabsHtml() +

      '<div class="detail__head">' +
        '<div style="min-width:0">' +
          '<h1 class="detail__title">📚 콘텐츠 주제 100선</h1>' +
          '<p class="detail__sub"><span class="pill pill--soft">10개 업종 × 10개 주제</span>' +
            '<span>눈길 → 정들기 → 발걸음, 10일이면 한 바퀴</span></p>' +
        '</div>' +
        '<button class="btn btn--primary" data-tp-all="1"' + (state.ind === 'all' ? ' hidden' : '') + '>전체 100개 다시 보기</button>' +
      '</div>' +

      '<div class="tp-cycle">' +
        STAGES.map(function (st, i) {
          return '<div class="tp-cycle__item tp-stage--' + (i + 1) + '">' +
            '<p class="tp-cycle__t"><span class="tp-stage__dot" aria-hidden="true"></span>' +
              esc(st.key) + '<i>' + esc(st.mark) + '</i></p>' +
            '<p class="tp-cycle__d">' + esc(st.role) + '</p>' +
          '</div>';
        }).join('') +
      '</div>' +

      '<div class="hook-note">' +
        '<b>한 바퀴가 기본입니다.</b> 01번부터 순서대로 하루 1편씩 올리면 10일이 한 바퀴예요. ' +
        '한 바퀴를 돌면 같은 순서에 <b>오늘 메뉴·오늘 손님 질문</b>만 바꿔서 다시 돌립니다. ' +
        '얼굴은 안 나와도 돼요 — 손, 메뉴, 가게 풍경이면 충분합니다.' +
      '</div>' +

      '<div class="hook-chips tp-chips">' + chips() + '</div>' +
      '<div id="tp-body">' + bodyHtml() + '</div>' +

      '<p class="hint" style="margin-top:18px">02번(숫자로 보는 우리 가게)은 실제 숫자로만 채워 주세요 · 어림잡은 값은 "하루 ○○잔쯤"처럼 밝혀 적으면 됩니다<br>' +
        '주제를 누르면 새 기획안 위자드의 주제 칸에 그대로 들어갑니다</p>' +
    '</div>';

    bind();
    window.scrollTo({ top: 0 });
  }

  function renderBody() {
    var host = document.getElementById('tp-body');
    if (host) host.innerHTML = bodyHtml();
    var chipsHost = document.querySelector('.tp-chips');
    if (chipsHost) chipsHost.innerHTML = chips();
  }

  function bind() {
    if (bound) return;
    bound = true;
    var main = document.getElementById('main');
    if (!main) return;

    main.addEventListener('click', function (e) {
      var tab = e.target.closest('[data-lib-tab]');
      if (tab) {
        if (tab.getAttribute('data-lib-tab') === 'hooks' && window.HookLibrary) window.HookLibrary.render();
        else render();
        return;
      }
      var pick = e.target.closest('[data-topic-pick]');
      if (pick) {
        var topic = pick.getAttribute('data-topic-pick');
        var name = pick.getAttribute('data-topic-ind-name') || '';
        var id = pick.getAttribute('data-topic-ind') || '';
        if (window.StudioStartFromTopic) {
          window.StudioStartFromTopic(topic, name, id);
        } else {
          toast('기획안 화면을 불러오지 못했어요 · 새로고침해 주세요', { warn: true });
        }
        return;
      }
      var chip = e.target.closest('[data-tp-indi]');
      if (chip) {
        state.ind = chip.getAttribute('data-tp-indi');
        renderBody();
        var allBtn = document.querySelector('[data-tp-all]');
        if (allBtn) allBtn.hidden = state.ind === 'all';
        var sec = document.getElementById('tp-body');
        if (sec) sec.scrollIntoView({ block: 'start', behavior: 'smooth' });
        return;
      }
      if (e.target.closest('[data-tp-all]')) {
        state.ind = 'all';
        renderBody();
        var allBtn2 = document.querySelector('[data-tp-all]');
        if (allBtn2) allBtn2.hidden = true;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  return { render: render, count: total };
})();
