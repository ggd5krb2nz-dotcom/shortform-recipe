/* ─────────────────────────────────────────────────────────────
   숏폼레시피 스튜디오 — 앱 로직
   ─────────────────────────────────────────────────────────────
   · 로그인 후에만 Supabase(reel_plans)를 조회합니다.
   · 14단계 위자드 → brief 저장(status: requested)
   · 피클이 plan 을 채워 넣으면(status: completed) 상세 뷰어 3탭 표시
   ───────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  var CFG = window.STUDIO_CONFIG || {};
  var TABLE = CFG.TABLE || 'reel_plans';
  var SAMPLE = window.STUDIO_SAMPLE || null;

  /* ── DOM ─────────────────────────────────────────────────── */
  var mainEl = document.getElementById('main');
  var crumbsEl = document.getElementById('crumbs');
  var countEl = document.getElementById('nav-count');
  var topCountEl = document.getElementById('topbar-count');
  var whoEl = document.getElementById('whoami');
  var modalRoot = document.getElementById('modal-root');
  var toastRoot = document.getElementById('toast-root');
  var sidebar = document.getElementById('sidebar');
  var scrim = document.getElementById('scrim');

  /* ── 상태 ────────────────────────────────────────────────── */
  var state = {
    session: null,
    plans: [],
    loaded: false,
    tableMissing: false,
    listError: '',
    filter: 'all',
    view: 'home',      // home | plans | wizard | detail | reels | landing
    currentId: null,
    current: null,     // {id,title,status,brief,plan,created_at,sample}
    detailError: '',
    tab: 'plan',       // plan | shoot | review
    wizard: { step: 0, answers: {}, title: '' },
    busy: false
  };

  /* ── 화면 주소(hash) — 새로고침·뒤로가기에서 그 화면 유지 ────── */
  var hashLock = false;
  function setHash(h) {
    if (hashLock || !h) return;
    if (location.hash === h) return;
    try { history.pushState(null, '', h); } catch (e) { location.hash = h; }
  }
  function replaceHash(h) {
    if (!h || location.hash === h) return;
    try { history.replaceState(null, '', h); } catch (e) {}
  }

  /* ── 유틸 ────────────────────────────────────────────────── */
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function S(v) { return v == null ? '' : String(v); }
  function has(v) { return v != null && String(v).trim() !== '' && !(Array.isArray(v) && !v.length); }
  function A(v) {
    if (v == null || v === '') return [];
    if (Array.isArray(v)) return v.filter(function (x) { return x != null && x !== ''; });
    return [v];
  }
  function O(v) { return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {}; }
  function nl2br(v) { return esc(v).replace(/\n/g, '<br>'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function fmtDay(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }
  function statusMeta(status, item) {
    if (status === 'completed') {
      /* 기획안이 완성된 건은 완료 톤으로. 검수 체크 개수는 상세 화면의 '최종 확인' 배지가 따로 보여 줍니다. */
      return { cls: 'pill--ok', label: '제작 완료', dot: true };
    }
    if (status === 'requested') return { cls: 'pill--wait', label: '요청됨', dot: true };
    return { cls: 'pill--line', label: '기획안', dot: false };
  }
  function badge(status, item) {
    var m = statusMeta(status, item);
    return '<span class="pill ' + m.cls + '">' + (m.dot ? '<i class="pill__dot"></i>' : '') + m.label + '</span>';
  }

  /* ── 토스트 / 모달 ───────────────────────────────────────── */
  function toast(msg, opts) {
    opts = opts || {};
    var el = document.createElement('div');
    el.className = 'toast' + (msg.length > 34 ? ' toast--wide' : '');
    el.innerHTML =
      '<svg class="toast__icon" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">' +
      (opts.warn
        ? '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5v6M12 16.4v.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
        : '<path d="M4.5 12.5l4.6 4.6L19.5 6.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>') +
      '</svg><span>' + esc(msg) + '</span>';
    toastRoot.appendChild(el);
    setTimeout(function () {
      el.classList.add('is-out');
      setTimeout(function () { el.remove(); }, 320);
    }, opts.ms || 3200);
  }

  function copyText(text, okMsg) {
    var done = function () { toast(okMsg || '복사했어요'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text, done); });
    } else {
      fallback(text, done);
    }
    function fallback(t, cb) {
      var ok = false;
      try {
        var ta = document.createElement('textarea');
        ta.value = t;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, t.length);
        ok = document.execCommand('copy');
        ta.remove();
      } catch (e) { ok = false; }
      if (ok) { cb(); return; }
      openModal({
        title: '직접 복사해 주세요',
        sub: '브라우저가 자동 복사를 막았어요. 아래 내용을 선택해서 복사해 주세요.',
        body: '<textarea class="textarea" id="manual-copy-text" readonly style="min-height:180px">' + esc(t) + '</textarea>',
        foot: '<button class="btn btn--primary" data-close="1">닫기</button>'
      });
      var mt = document.getElementById('manual-copy-text');
      if (mt) { mt.focus(); mt.select(); }
      toast('자동 복사가 막혔어요 · 열린 창에서 직접 복사해 주세요', { warn: true, ms: 4200 });
    }
  }

  function closeModal() {
    modalRoot.hidden = true;
    modalRoot.innerHTML = '';
    document.body.style.overflow = '';
  }

  function openModal(opts) {
    var id = 'm' + Date.now();
    modalRoot.innerHTML =
      '<div class="modal__backdrop" data-close="1"></div>' +
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="' + id + '-t">' +
        '<div class="modal__head">' +
          '<div><p class="modal__title" id="' + id + '-t">' + esc(opts.title) + '</p>' +
          (opts.sub ? '<p class="modal__sub">' + esc(opts.sub) + '</p>' : '') + '</div>' +
          '<button class="btn btn--ghost btn--sm modal__close" data-close="1">닫기</button>' +
        '</div>' +
        '<div class="modal__body">' + (opts.body || '') + '</div>' +
        '<div class="modal__foot">' + (opts.foot || '') + '</div>' +
      '</div>';
    modalRoot.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  modalRoot.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) closeModal();
    var sp = e.target.closest('[data-save-plan]');
    if (sp) savePlanJson(sp);
    var cp = e.target.closest('[data-modal-copy]');
    if (cp) {
      var raw = cp.getAttribute('data-modal-copy');
      var node = document.getElementById(raw);
      copyText(node ? node.textContent : raw, cp.getAttribute('data-copy-msg') || '복사했어요');
    }
  });

  /* 피클이 보내준 plan JSON을 이 앱에서 바로 넣기 (로그인 사용자만 · RLS 적용) */
  async function savePlanJson(btn) {
    var ta = document.getElementById('plan-json');
    var raw = ((ta && ta.value) || '').trim()
      .replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    if (!raw) { toast('붙여넣은 내용이 없어요', { warn: true }); return; }

    var obj;
    try { obj = JSON.parse(raw); }
    catch (err) { toast('JSON 형식이 아니에요 · ' + err.message, { warn: true, ms: 5200 }); return; }
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      toast('plan 은 { } 모양 객체여야 해요', { warn: true });
      return;
    }

    var cl = db();
    var id = state.currentId || (state.current && state.current.id);
    if (!cl || !id) { toast('로그인이 필요해요', { warn: true }); return; }

    var label = btn.textContent;
    btn.disabled = true;
    btn.textContent = '저장하는 중…';

    var res = await cl.from(TABLE)
      .update({ plan: obj, status: 'completed' })
      .eq('id', id)
      .select('id,title,status,brief,plan,created_at,updated_at')
      .single();

    if (res.error) {
      btn.disabled = false;
      btn.textContent = label;
      var d = describeDbError(res.error);
      toast(d.text, { warn: true, ms: 5200 });
      return;
    }

    closeModal();
    state.current = res.data;
    state.view = 'detail';
    state.tab = 'plan';
    render();
    window.scrollTo({ top: 0 });
    toast('기획안을 저장했어요 · 완료됨으로 바뀌었습니다', { ms: 3800 });
    loadPlans();
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modalRoot.hidden) closeModal();
  });

  /* ── 사이드바(모바일) ─────────────────────────────────────── */
  function setSidebar(open) {
    sidebar.classList.toggle('is-open', !!open);
    scrim.hidden = !open;
  }
  scrim.addEventListener('click', function () { setSidebar(false); });
  var menuBtn = document.getElementById('btn-menu');
  if (menuBtn) menuBtn.addEventListener('click', function () { setSidebar(!sidebar.classList.contains('is-open')); });

  /* ── Supabase ────────────────────────────────────────────── */
  function db() {
    var a = window.PickleAuth;
    return a && a.client ? a.client() : null;
  }

  function describeDbError(err) {
    var code = (err && (err.code || err.error_code)) || '';
    var msg = S(err && err.message);
    if (code === 'PGRST205' || /could not find the table/i.test(msg) || /does not exist/i.test(msg)) {
      return { tableMissing: true, text: '아직 Supabase에 ' + TABLE + ' 테이블이 없어요. supabase_setup.sql을 실행하면 저장소가 켜집니다.' };
    }
    if (code === '42501' || (err && err.status === 403) || /permission denied/i.test(msg) || /row-level security/i.test(msg)) {
      return { tableMissing: false, text: '이 계정으로는 테이블에 접근할 수 없어요 · RLS 정책을 확인해 주세요.' };
    }
    if (/failed to fetch|network|load failed/i.test(msg)) {
      return { tableMissing: false, text: 'Supabase에 연결하지 못했어요 · 네트워크를 확인해 주세요.' };
    }
    return { tableMissing: false, text: msg ? msg.slice(0, 160) : '알 수 없는 오류가 났어요.' };
  }

  async function loadPlans() {
    var cl = db();
    if (!cl) { state.loaded = true; render(); return; }
    var res = await cl.from(TABLE)
      .select('id,title,status,brief,plan,created_at,updated_at')
      .order('created_at', { ascending: false })
      .limit(100);
    if (res.error) {
      var d = describeDbError(res.error);
      state.tableMissing = d.tableMissing;
      state.listError = d.text;
      state.plans = [];
    } else {
      state.tableMissing = false;
      state.listError = '';
      state.plans = res.data || [];
    }
    state.loaded = true;
    render();
  }

  async function fetchPlan(id) {
    var cl = db();
    if (!cl) return null;
    var res = await cl.from(TABLE)
      .select('id,title,status,brief,plan,created_at,updated_at')
      .eq('id', id)
      .limit(1)
      .maybeSingle();
    if (res.error) {
      var d = describeDbError(res.error);
      state.tableMissing = d.tableMissing;
      state.detailError = d.text;
      return null;
    }
    state.detailError = '';
    return res.data;
  }

  async function deletePlan(id, btn) {
    var item = state.plans.filter(function (p) { return p.id === id; })[0] || state.current;
    if (!id || id === 'sample' || (item && item.sample)) { toast('샘플은 삭제할 수 없어요', { warn: true }); return; }
    var title = (item && item.title) || '이 기획안';
    if (!window.confirm('“' + title + '” 기획안을 삭제할까요?\n삭제하면 되돌릴 수 없어요.')) return;
    var cl = db();
    if (!cl) { toast('로그인이 필요해요', { warn: true }); return; }
    if (btn) { btn.disabled = true; btn.textContent = '삭제 중…'; }
    var res = await cl.from(TABLE).delete().eq('id', id);
    if (res.error) {
      if (btn) { btn.disabled = false; btn.textContent = '삭제'; }
      toast(describeDbError(res.error).text, { warn: true, ms: 5200 });
      return;
    }
    state.plans = state.plans.filter(function (p) { return p.id !== id; });
    toast('기획안을 삭제했어요');
    goPlans();
  }

  var realtimeChannel = null;
  function watchPlans() {
    var cl = db();
    if (!cl || realtimeChannel) return;
    try {
      realtimeChannel = cl.channel('studio-reel-plans')
        .on('postgres_changes', { event: '*', schema: 'public', table: TABLE }, function (payload) {
          var row = payload && payload.new ? payload.new : null;
          var cur = state.current;
          if (row && cur && !cur.sample && row.id === cur.id) {
            if (row.status === 'completed' && cur.status !== 'completed') {
              state.current = Object.assign({}, cur, row, { plan: row.plan });
              if (state.view === 'detail') {
                state.tab = state.tab || 'plan';
                render();
                toast('피클이 기획안을 채웠어요! 기획안 탭에서 확인하세요');
              }
            }
          }
          loadPlans();
        })
        .subscribe();
    } catch (e) {
      console.warn('[realtime]', e);
    }
  }

  /* ── 화면 전환 ───────────────────────────────────────────── */
  function setNav(name) {
    document.querySelectorAll('.nav__item').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-nav') === name);
    });
  }

  function setCrumbs(items) {
    crumbsEl.innerHTML = items.map(function (t, i) {
      var last = i === items.length - 1;
      return (i ? '<span class="crumbs__sep">/</span>' : '') +
        '<span' + (last ? ' class="crumbs__now"' : '') + '>' + esc(t) + '</span>';
    }).join('');
  }

  function goHome() {
    if (window.Landing) window.Landing.close();
    state.view = 'home';
    state.currentId = null;
    state.current = null;
    setNav('home');
    render();
    setHash('#home');
    window.scrollTo({ top: 0 });
  }

  function goPlans() {
    if (window.Landing) window.Landing.close();
    state.view = 'plans';
    state.currentId = null;
    state.current = null;
    state.filter = 'all';
    setNav('plans');
    render();
    setHash('#saved');
    window.scrollTo({ top: 0 });
  }

  /* 샘플은 화면에서만 연습 — 원본 객체를 건드리지 않게 깊은 복사 */
  function sampleCopy() {
    var c = Object.assign({}, SAMPLE);
    try { c.plan = JSON.parse(JSON.stringify(SAMPLE.plan || {})); } catch (e) { c.plan = SAMPLE.plan; }
    return c;
  }

  function openDetail(item, tab) {
    if (window.Landing) window.Landing.close();
    state.view = 'detail';
    state.currentId = item.id;
    state.current = item;
    state.tab = tab || (item.status === 'completed' && item.plan ? 'plan' : 'brief');
    state.detailError = '';
    setNav(item.sample ? 'sample' : 'plans');
    setSidebar(false);
    render();
    mainEl.scrollTop = 0;
    window.scrollTo({ top: 0 });
    setHash(item.sample ? '#sample' : '#plan/' + encodeURIComponent(item.id));
  }

  async function openPlanById(id, tab) {
    if (id === 'sample' && SAMPLE) { openDetail(sampleCopy(), tab); return; }
    var local = state.plans.filter(function (p) { return p.id === id; })[0];
    if (local) openDetail(local, tab);
    var fresh = await fetchPlan(id);
    if (fresh) {
      state.current = fresh;
      var idx = state.plans.findIndex(function (p) { return p.id === id; });
      if (idx >= 0) state.plans[idx] = fresh;
      if (state.view === 'detail') render();
    } else if (!local) {
      toast('기획안을 불러오지 못했어요', { warn: true });
      goHome();
    }
  }

  function startWizard() {
    if (window.Landing) window.Landing.close();
    state.view = 'wizard';
    state.wizard = { step: 0, answers: {}, title: '' };
    setNav('new');
    setSidebar(false);
    render();
    mainEl.scrollTop = 0;
    window.scrollTo({ top: 0 });
    setHash('#new');
  }

  function goReels() {
    if (window.Landing) window.Landing.close();
    state.view = 'reels';
    state.currentId = null;
    setNav('reels');
    if (window.ReelLibrary) window.ReelLibrary.render();
    else { toast('레퍼런스 라이브러리를 불러오지 못했어요 · 새로고침해 주세요', { warn: true }); goHome(); return; }
    setHash('#reels');
    window.scrollTo({ top: 0 });
  }

  /* 업종별 후킹문구 330선 */
  function goHooks() {
    if (window.Landing) window.Landing.close();
    state.view = 'hooks';
    state.currentId = null;
    setNav('hooks');
    if (window.HookLibrary) window.HookLibrary.render();
    else { toast('후킹문구 라이브러리를 불러오지 못했어요 · 새로고침해 주세요', { warn: true }); goHome(); return; }
    setHash('#hooks');
    window.scrollTo({ top: 0 });
  }

  function applyHash() {
    if (!state.session) return;
    var raw = S(location.hash).replace(/^#/, '');
    var p = raw ? raw.split('/') : [];
    var isLanding = /^landing(?:-|$)/.test(raw);
    if (!isLanding && window.Landing) window.Landing.close();
    hashLock = true;
    try {
      if (!raw || p[0] === 'home') {
        state.view = 'home'; state.currentId = null; state.current = null; state.filter = 'all';
        setNav('home'); render(); window.scrollTo({ top: 0 });
      } else if (p[0] === 'saved') {
        state.view = 'plans'; state.currentId = null; state.current = null;
        setNav('plans'); render();
      } else if (p[0] === 'new') {
        state.view = 'wizard';
        if (!state.wizard || state.wizard.step == null) state.wizard = { step: 0, answers: {}, title: '' };
        setNav('new'); render();
      } else if (p[0] === 'sample') {
        if (SAMPLE) {
          state.view = 'detail'; state.currentId = 'sample'; state.current = sampleCopy();
          state.tab = 'plan'; setNav('sample'); render();
        } else { state.view = 'home'; setNav('home'); render(); }
      } else if (p[0] === 'reels') {
        state.view = 'reels'; state.currentId = null; setNav('reels');
        if (window.ReelLibrary) window.ReelLibrary.render(); else renderHome();
      } else if (p[0] === 'hooks') {
        state.view = 'hooks'; state.currentId = null; setNav('hooks');
        if (window.HookLibrary) window.HookLibrary.render(); else renderHome();
      } else if (p[0] === 'plan' && p[1]) {
        openPlanById(decodeURIComponent(p[1]), p[2]);
      } else if (isLanding) {
        state.view = 'landing';
        setNav(raw.indexOf('landing-refs') === 0 ? 'lp-samples' : (raw.indexOf('landing-saved') === 0 ? 'lp-projects' : 'lp'));
        if (window.Landing) window.Landing.openFromHash(location.hash);
      } else {
        state.view = 'home'; setNav('home'); render();
      }
    } finally { hashLock = false; }
  }
  window.addEventListener('popstate', applyHash);
  window.addEventListener('hashchange', function () { if (!hashLock) applyHash(); });

  /* ── 위자드 정의 ─────────────────────────────────────────── */
  var STEPS = [
    {
      key: 'platform', q: '어디에 올릴 영상인가요?',
      hint: '플랫폼마다 화면 비율과 첫 3초 감각이 조금씩 달라요.',
      type: 'choice', def: '인스타그램 릴스',
      options: [
        { v: '인스타그램 릴스', e: '📸', d: '9:16 · 30초 전후가 가장 편해요' },
        { v: '유튜브 쇼츠', e: '▶️', d: '9:16 · 60초까지 여유 있어요' },
        { v: '틱톡', e: '🎵', d: '9:16 · 첫 3초에 더 목매는 편' }
      ]
    },
    {
      key: 'brand', q: '업종과 브랜드명을 알려 주세요',
      hint: '예) 울산 동네 수제 케이크집 · 오후의 오븐',
      diag: '① 가게를 한 줄로 소개한다면 어떻게 말씀하시겠어요? 이 한 줄이 영상의 첫 문장 재료가 돼요',
      type: 'text', placeholder: '업종 · 브랜드명',
      suggests: ['울산 동네 수제 케이크집', '변호사 사무소', '네일아트샵', '헬스장', '인테리어 업체']
    },
    {
      key: 'topic', q: '영상에서 무엇을 보여줄 건가요?',
      hint: '한 문장으로 적어 주세요. 이 문장이 기획안의 뼈대가 됩니다.',
      type: 'textarea', placeholder: '예) 딸기 케이크 고르는 기준 — 겉모습이 아니라 단면',
      suggests: ['우리 제품 고르는 기준', '실제 상담·시공 사례', '작업 과정 비하인드', '가격 비교', '손님이 자주 묻는 질문', '처음 온 손님이 제일 많이 묻는 질문', '대표님만의 판단 기준']
    },
    {
      key: 'format', q: '어떤 형식의 영상인가요?',
      hint: '형식이 정해지면 장면 구성이 자동으로 잡혀요.',
      type: 'choice', def: '알려 주기',
      options: [
        { v: '알려 주기', e: '💡', d: '기준·방법을 가르쳐 주는 형식' },
        { v: '후기·사례', e: '💬', d: '실제 손님 후기·상담 사례로 신뢰' },
        { v: '비교·반전', e: '🔁', d: '흔한 것 vs 우리 것 비교' },
        { v: '꿀팁', e: '✨', d: '작은 팁 하나를 바로 써먹게' },
        { v: '일상·공감', e: '☕', d: '가게 일상으로 친근하게' }
      ]
    },
    {
      key: 'length', q: '영상 길이는 얼마로 할까요?',
      hint: '15초는 한 메시지, 30초는 훅+근거+CTA, 60초는 사례 설명에 좋아요.',
      type: 'choice', def: '30초',
      options: [
        { v: '15초', e: '⚡', d: '한 문장만 남기는 임팩트형' },
        { v: '30초', e: '🎯', d: '가장 무난한 기본값' },
        { v: '45초', e: '🧩', d: '근거를 두 개까지 설명' },
        { v: '60초', e: '📖', d: '사례·과정을 자세히' }
      ]
    },
    {
      key: 'audience', q: '누가 보길 원하나요?',
      hint: '나이·상황·지역까지 적으면 훅 문장이 훨씬 정확해져요. 넓은 "사장님들"보다 한 업종·한 상황을 콕 집는 게 지목형 훅의 핵심이에요.',
      diag: '③ 주로 오는 손님은 누구인가요? (나이·상황·지역까지)',
      note: {
        title: '고객의 일상 문제와 속마음부터 — 고객 고민 분석 → 터지는 주제 → 30초 대본',
        items: [
          '고객이 일상에서 실제로 겪는 문제를 2~3개 적으면 훅과 공감 장면이 그대로 나와요',
          '고객 속마음은 고객이 실제로 하는 말투 그대로 한 문장으로 (예: "포장은 예쁜데 맛이 없으면 진짜 민망해…")',
          '이 속마음이 3~10초 공감 구간의 대사가 되고, 기획안 요약에도 같이 적혀요'
        ]
      },
      extraFields: [{
        key: 'mind', label: '고객 속마음 한 문장 (선택)',
        placeholder: '예) 생일 케이크인데 맛없으면 진짜 민망해… 어디가 단면이 예쁜지 모르겠어',
        hint: '고객이 실제로 말하는 거친 표현 그대로 적어 주세요 · 기획안에 "고객 속마음"으로 들어가요',
        multiline: true
      }],
      type: 'textarea', placeholder: '예) 아이 생일 케이크를 고민하는 30~40대 엄마',
      suggests: ['30~40대 엄마', '예비 신혼부부', '지역 자영업자', '20대 직장인', '상담을 망설이는 고객', '처음 온 손님', '상담 전에 망설이는 손님']
    },
    {
      key: 'selling', q: '우리만의 진짜 강점은 무엇인가요?',
      hint: '"친절해요"보다 "1호에 딸기 20개", "6년째 같은 자리"처럼 숫자와 근거가 훨씬 세요. 넓은 장점 여러 개보다 하나를 깊게 파는 게 훨씬 잘 통해요.',
      diag: '② 제일 자신 있는 메뉴·서비스는 무엇인가요?',
      note: {
        title: '킬링 USP는 하나만 — 넓은 팁 10개보다 깊은 케이스 1개',
        items: [
          '손님이 다른 곳과 비교할 때 실제로 갈리는 지점인가요',
          '말이 아니라 화면으로 보여 줄 수 있나요',
          '숫자·시간·조건으로 확인되나요 (1호 20개, 6년째 같은 자리, 당일 작업)',
          '경쟁사가 그대로 따라 하기 어려운가요',
          '대표님이 3분 이상 말할 수 있는 기준인가요'
        ]
      },
      type: 'textarea', placeholder: '예) 아침 7시 시장에서 직접 고른 딸기, 1호 한 판에 20개, 동물성 크림 100%',
      suggests: ['직접 고른 재료', '숫자로 보여 주는 기준', '실제 후기·사례', '당일 작업', '견적 전부 공개', 'A/S 보증', '대표님 기준 1가지', '현장 케이스 1개', '다른 곳과 다른 판단 기준', '작업 전/후 확인']
    },
    {
      key: 'hook', q: '첫 3초는 어떤 방식으로 잡을까요?',
      hint: 'AI 추천을 고르면 소재에 맞춰 피클이 고릅니다. 첫 3초의 목표는 설명이 아니라 스크롤 멈추기예요.',
      diag: '④ 처음 온 손님이 제일 많이 묻는 질문은 무엇인가요? 이 답이 그대로 첫 3초 재료가 돼요',
      note: {
        title: '첫 3초 3요소 · 인사·로고·배경 컷 금지',
        items: [
          '시각(첫 화면) + 자막(0.5초 안에) + 음성(첫 문장)을 동시에 — 40%는 무음으로 봐요',
          '질문형보다 단정형, 숫자는 100만 대신 47만처럼 구체적으로',
          '한 방보다 여러 공식으로 반복 테스트하고 가장 강한 것을 남기기',
          '첫 1초에 인사·로고·인트로·배경 컷은 넣지 않기',
          '아래 [후킹 330선에서 고르기]로 업종별 후킹 문구를 그대로 가져올 수 있어요'
        ]
      },
      extraFields: [{
        key: 'hookline',
        label: '첫 3초 문구 (선택)',
        placeholder: '예) 요즘 난리 난 [지역] [메뉴], 오픈런 각입니다',
        hint: '여기 적은 문장을 피클이 첫 3초 대사로 다듬어요 · [대괄호]는 우리 가게 것으로 바꿔 주세요',
        multiline: true
      }],
      type: 'choice', def: 'AI 추천',
      options: [
        { v: 'AI 추천', e: '🥒', d: '소재에 맞춰 피클이 고르기', g: '피클이 고르기' },
        { v: '호기심형', e: '🔍', d: '신뢰요소 + 상식 뒤집는 결과', g: '후킹 6공식' },
        { v: '부정·손해형', e: '⚠️', d: '하지 마 + 겪게 될 손해', g: '후킹 6공식' },
        { v: '숫자·구체형', e: '🔢', d: '정확한 숫자 + 짧은 시간 + 결과', g: '후킹 6공식' },
        { v: '지목형', e: '🎯', d: '딱 이 사람 + 지금 겪는 고통', g: '후킹 6공식' },
        { v: '비교·반전형', e: '🔁', d: '다들 이렇게 + 반전', g: '후킹 6공식' },
        { v: '비주얼·밈형', e: '🎬', d: '강한 첫 장면 + 짧은 자막', g: '후킹 6공식' },
        { v: '내부자 비밀형', e: '🤫', d: '대표님들이 먼저 안 알려주는 것', g: '에이디랩(AD LAB) 4패턴' },
        { v: '손해 경고형', e: '🚨', d: '안 하면 새는 돈·시간을 짚기', g: '에이디랩(AD LAB) 4패턴' },
        { v: 'A vs B 대비형', e: '⚖️', d: '비슷해 보이는 둘을 나란히', g: '에이디랩(AD LAB) 4패턴' },
        { v: '본질 재정의형', e: '💡', d: '파는 것을 다시 정의하기', g: '에이디랩(AD LAB) 4패턴' }
      ]
    },
    {
      key: 'appearance', q: '영상에 누가 나오나요?',
      hint: '얼굴이 안 나와도 손·제품 인서트만으로 충분히 만들어요.',
      type: 'choice', def: '출연자 0 — 손·제품 인서트 100',
      options: [
        { v: '얼굴 공개', e: '🙂', d: '대표·직원이 직접 설명' },
        { v: '출연자 0 — 손·제품 인서트 100', e: '✋', d: '손과 제품만' },
        { v: '목소리만', e: '🎙️', d: '화면은 제품, 목소리로 설명' }
      ]
    },
    {
      key: 'sources', q: '촬영할 수 있는 장소와 소스는요?',
      hint: '있는 것만 적어 주세요. 없는 건 피클이 대체 장면으로 짜 드려요.',
      type: 'textarea', placeholder: '예) 작업대, 매장 전경, 제품 클로즈업, 카톡 화면',
      suggests: ['실제 제품 사진', '매장 전경', '작업대', '손 인서트', '제품 클로즈업', '카톡 화면', '계약서·서류', '고객 후기 화면', '시장·재료', '실제 현장 영상', '작업 전/후', '첫 1초에 쓸 장면']
    },
    {
      key: 'cta', q: '마지막에 어떤 행동을 유도할까요?',
      hint: '한 가지만 고르는 게 가장 잘 통해요. 마지막 3초는 CTA 하나로 끝내요.',
      diag: '⑤ 영상을 본 손님이 딱 하나 해 줬으면 하는 행동은 무엇인가요?',
      note: {
        title: '마무리는 이득형으로 — "팔로우하세요" 대신 무엇을 더 얻는지',
        items: [
          '25~30초는 "팔로우하세요"만 하지 않고, 팔로우하면 뭘 더 받는지 한 문장으로 말해요',
          '예) "다음 편에 견적서에서 빼야 할 항목 올려요, 팔로우해 두세요"',
          'CTA는 1개만 · 촬영 가능한 화면(프로필·카톡 화면)으로 끝내기'
        ]
      },
      type: 'textarea', placeholder: '예) 프로필 링크 → 카톡 채널 예약',
      suggests: ['프로필 링크', '카톡 채널 예약', '댓글 키워드', 'DM', '전화 문의', '저장하기', '댓글에 키워드 남기기']
    },
    {
      key: 'tone', q: '말투와 분위기는요?',
      hint: '업종마다 잘 먹히는 온도가 달라요.',
      type: 'choice', def: '가벼운 존댓말',
      options: [
        { v: '가벼운 존댓말', e: '🙂', d: '편하지만 예의 있는 톤' },
        { v: '친근한 반말', e: '😄', d: '동네 단골 같은 톤' },
        { v: '신뢰감 있는 전문가 톤', e: '🎩', d: '병원·법률·시공에 잘 맞음' }
      ]
    },
    {
      key: 'reference', q: '따라 하고 싶은 레퍼런스가 있나요?',
      hint: '아래 추천에서 고르면 입력칸이 바로 채워집니다(고른 뒤 수정 가능). 릴스 링크나 @계정명을 직접 적어도 됩니다.',
      type: 'text', placeholder: '예) @matdori.world 또는 릴스 링크'
    },
    {
      key: 'extra', q: '마지막으로, 추가로 바라는 점이 있나요?',
      hint: '피해야 할 표현, 꼭 넣을 장면, 클라이언트가 싫어하는 스타일 등 무엇이든요. 금지어는 대본·검수에 그대로 반영돼요.',
      diag: '⑥ 절대 넣으면 안 되는 말·장면은 무엇인가요?',
      type: 'final', placeholder: '예) 얼굴은 절대 나오지 않게, 자막은 짧게 / "완치" 같은 표현 금지'
    }
  ];

  function answerOf(step) {
    var v = state.wizard.answers[step.key];
    if (v == null || v === '') return step.def || '';
    return v;
  }

  function wizardTitle() {
    if (state.wizard.title.trim()) return state.wizard.title.trim();
    var a = state.wizard.answers;
    var topic = S(a.topic).trim();
    var brand = S(a.brand).trim();
    if (topic) {
      var short = topic.length > 46 ? topic.slice(0, 46) + '…' : topic;
      return brand ? short + ' · ' + brand.split('·').pop().trim() : short;
    }
    if (brand) return brand + ' 릴스 기획안';
    return '새 릴스 기획안';
  }

  /* ── 렌더 ────────────────────────────────────────────────── */
  function render() {
    /* 랜딩페이지 만들기 화면이 떠 있을 때는 그 화면이 직접 그립니다 */
    if (state.view === 'landing') return;

    if (countEl) {
      if (state.plans.length) { countEl.hidden = false; countEl.textContent = String(state.plans.length); }
      else { countEl.hidden = true; }
    }
    if (topCountEl) topCountEl.textContent = '기획안 ' + state.plans.length;

    if (state.view === 'wizard') renderWizard();
    else if (state.view === 'plans') renderPlans();
    else if (state.view === 'detail') { renderDetail(); restoreChecks(); syncReviewPill(); }
    else if (state.view === 'reels') {
      if (window.ReelLibrary) window.ReelLibrary.render();
      else renderHome();
    }
    else if (state.view === 'hooks') {
      if (window.HookLibrary) window.HookLibrary.render();
      else renderHome();
    }
    else renderHome();
  }

  /* 검수 진행 상태 — 체크박스와 기획안 상태가 어긋나지 않게 같은 값을 씁니다.
     저장 키에 plan.updated_at 을 넣어, 기획안이 새로 완성되면 검수를 다시 시작합니다. */
  function checkKey(item, id) {
    var stamp = item && item.updated_at ? String(item.updated_at).replace(/[^0-9]/g, '').slice(0, 14) : 'v0';
    return 'sfs.check.' + ((item && item.id) || 'x') + '.' + stamp + '.' + id;
  }

  /* 자료 기반 고정 검수 — 기획안에 review 데이터가 없어도 항상 같은 기준으로 확인합니다.
     (기준 원문: docs/shortform-studio-master-rules.md §9) */
  var FIXED_REVIEW = [
    { g: '첫 3초', t: '첫 1초에 인사·로고·배경 컷이 없다 (바로 장면·자막·말이 나온다)' },
    { g: '첫 3초', t: '첫 3초에 시각(화면)·자막(0.5초 안에)·음성(대사) 세 가지가 다 있다' },
    { g: '첫 3초', t: '첫 문장이 질문이 아닌 단정형이고, 숫자는 100만 대신 47만처럼 구체적이다' },
    { g: '무음 재생', t: '무음으로 처음부터 끝까지 봤을 때 자막만으로 내용이 이해된다' },
    { g: '세이프존', t: '상·하단 20%에는 로고·자막·핵심 피사체가 없다 (가운데 60%에 핵심)' },
    { g: '세이프존', t: '자막은 아래 22% 위치, 위 12%는 비어 있다' },
    { g: '자막·말투', t: '대사 끝에 마침표가 없고, 접속어·상투적 마무리·AI 티 표현이 없다' },
    { g: '자막·말투', t: '한 영상에 메시지 1개, CTA 1개로 끝난다' },
    { g: '사실', t: '숫자·금액·기간·퍼센트가 실제 확인된 값이다 (지어낸 수치 0건)' },
    { g: '사실', t: '후기·상담 사례가 실제 있었던 일이고, 스톡·예시 사진을 현장처럼 쓰지 않았다' },
    { g: '규정', t: '의료·법률·과장 표현 검수에서 경고 0건이다 (또는 대체 표현으로 바꿨다)' },
    { g: '납품', t: '9:16 · 1080×1920 · 30fps · 길이 ±0.3초, 자막본+무자막본+썸네일이 준비됐다' },
    /* 아래 4개는 2026-12-02 추가 — 기존 항목 순서를 건드리지 않으려 뒤에 붙이고,
       화면에서는 GROUP_ORDER 로 제자리에 보여 줍니다(저장된 체크 위치가 어긋나지 않게) */
    { g: '분량', t: '대본이 공백 제외 180~210자(30초 기준)이고, 소리 내어 읽으면 30초 안에 들어온다 (15초·60초는 같은 비율)' },
    { g: '자막·말투', t: '화면 자막은 한 줄 10자 이내(최대 14자)이고, 한 화면에 두 줄을 넘지 않는다' },
    { g: '자막·말투', t: '마지막 3초는 "팔로우하세요" 대신 팔로우하면 뭘 더 얻는지 말한다 (이득형 엔딩)' },
    { g: '납품', t: '릴스 커버 제목 2개가 각 12자 이내로 준비됐다' }
  ];
  var REVIEW_GROUPS = ['첫 3초', '무음 재생', '세이프존', '분량', '자막·말투', '사실', '규정', '납품'];

  function reviewKeys(item) {
    var rv = O(O((item || {}).plan).review);
    var keys = [];
    A(rv.hook_checks).forEach(function (x, i) { keys.push({ id: 'hook-' + i, def: !!O(x).ok }); });
    A(rv.selling_point_steps).forEach(function (x, i) { keys.push({ id: 'step-' + i, def: false }); });
    FIXED_REVIEW.forEach(function (x, i) { keys.push({ id: 'fixed-' + i, def: false }); });
    return keys;
  }

  function reviewStats(item) {
    var keys = reviewKeys(item);
    if (!keys.length) return null;
    var done = 0;
    keys.forEach(function (k) {
      var stored = null;
      try { stored = localStorage.getItem(checkKey(item, k.id)); } catch (e) {}
      var on = stored == null ? k.def : stored === '1';
      if (on) done += 1;
    });
    return { done: done, total: keys.length };
  }

  function syncReviewPill() {
    var el = document.getElementById('review-pill');
    var statusEl = document.getElementById('status-badge');
    if (statusEl && state.current) statusEl.innerHTML = badge(state.current.status, state.current);
    if (!el) return;
    var s = reviewStats(state.current || {});
    if (!s) { el.hidden = true; return; }
    el.hidden = false;
    el.classList.remove('pill--line', 'pill--ok', 'pill--wait');
    el.classList.add(s.done === s.total ? 'pill--ok' : 'pill--line');
    el.innerHTML = (s.done === s.total ? '<i class="pill__dot"></i>' : '') +
      '최종 확인 ' + s.done + '/' + s.total + (s.done === s.total ? ' 완료' : '');
  }

  /* 검수 체크박스는 이 브라우저에만 기억합니다(기획안 데이터는 건드리지 않음) */
  function restoreChecks() {
    if (state.current && state.current.sample) return;
    mainEl.querySelectorAll('input[type="checkbox"][data-check]').forEach(function (cb) {
      try {
        var v = localStorage.getItem(checkKey(state.current, cb.getAttribute('data-check')));
        if (v === '1') cb.checked = true;
        else if (v === '0') cb.checked = false;
      } catch (e) {}
    });
  }

  /* ── 홈 ──────────────────────────────────────────────────── */
  function renderHome() {
    setNav('home');
    setCrumbs(['홈']);
    var total = state.plans.length;
    var req = state.plans.filter(function (p) { return p.status === 'requested'; }).length;
    var done = state.plans.filter(function (p) { return p.status === 'completed'; }).length;

    var html = '<div class="wrap">';

    html +=
      '<section class="hero">' +
        '<p class="hero__eyebrow">SHORTFORM RECIPE · STUDIO</p>' +
        '<h1 class="hero__title">릴스 한 편,<br>질문 14개면 기획이 끝나요.</h1>' +
        '<p class="hero__desc">플랫폼부터 CTA까지 14단계로 정리하면, 피클이 기획안 · 대본 · 장면별 촬영·편집표 · 외주서까지 채워 넣습니다. 사장님께 그대로 보내도 되는 형태로 나와요.</p>' +
        '<div class="hero__actions">' +
          '<button class="btn btn--primary btn--lg" data-act="new">+ 새 기획안 만들기</button>' +
          '<button class="btn btn--line btn--lg" data-act="sample">샘플 기획안 보기</button>' +
        '</div>' +
        '<div class="hero__stats">' +
          '<div class="stat"><b>' + total + '</b><span>내 기획안</span></div>' +
          '<div class="stat"><b>' + req + '</b><span>피클 작업 중</span></div>' +
          '<div class="stat"><b>' + done + '</b><span>완성</span></div>' +
        '</div>' +
      '</section>';

    if (state.tableMissing) {
      html += '<div style="margin-top:16px" class="notice">' +
        '<svg class="notice__icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5v6M12 16.4v.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '<span>저장소가 아직 켜지지 않았어요. Supabase SQL Editor에서 <b>supabase_setup.sql</b>을 한 번 실행하면 기획안이 저장되고 목록에 쌓입니다. 그동안에도 <b>샘플 기획안</b>으로 모든 화면을 볼 수 있어요.</span></div>';
    } else if (state.listError) {
      html += '<div style="margin-top:16px" class="notice"><span>' + esc(state.listError) + '</span></div>';
    }

    /* 목록 */
    html += '<div class="block-head"><h2>내 기획안 저장소</h2>' +
      '<span style="display:flex;gap:6px"><button class="btn btn--soft btn--sm" data-act="reload">새로고침</button>' +
      '<button class="btn btn--line btn--sm" data-act="open-saved">저장소 전체 보기</button></span></div>';

    if (state.loaded && state.plans.length) {
      var filters = [['all', '전체 ' + total], ['requested', '요청됨 ' + req], ['completed', '완료 ' + done]];
      html += '<div class="suggests" style="margin:0 0 12px">' + filters.map(function (f) {
        return '<button class="suggest' + (state.filter === f[0] ? ' is-on' : '') + '" data-filter="' + f[0] + '">' + f[1] + '</button>';
      }).join('') + '</div>';
    }

    var list = state.plans.filter(function (p) {
      return state.filter === 'all' || p.status === state.filter;
    });

    if (!state.loaded) {
      html += '<div class="empty"><div class="empty__icon">⏳</div>불러오는 중…</div>';
    } else if (!list.length) {
      html += '<div class="plan-list">' + (SAMPLE ? planItemHtml({
        id: 'sample', title: SAMPLE.title, status: 'completed', sample: true,
        created_at: SAMPLE.created_at
      }) : '') + '</div>' +
      '<div class="empty" style="padding:30px 20px 10px">' +
        (state.plans.length
          ? '이 상태의 기획안은 아직 없어요.'
          : '샘플로 화면을 먼저 둘러보세요.<br>새 기획안을 만들면 피클이 채워서 여기에 쌓아 줍니다.') +
      '</div>';
    } else {
      html += '<div class="plan-list">' + list.map(planItemHtml).join('') + '</div>';
      if (SAMPLE) {
        html += '<div class="plan-list" style="margin-top:10px">' + planItemHtml({
          id: 'sample', title: SAMPLE.title, status: 'completed', sample: true, created_at: SAMPLE.created_at
        }) + '</div>';
      }
    }

    html += '</div>';
    mainEl.innerHTML = html;
  }

  /* ── 내 기획안 저장소 (사이드바 메뉴의 그 화면) ─────────────── */
  function renderPlans() {
    setNav('plans');
    setCrumbs(['내 기획안 저장소']);
    var total = state.plans.length;
    var req = state.plans.filter(function (p) { return p.status === 'requested'; }).length;
    var done = state.plans.filter(function (p) { return p.status === 'completed'; }).length;
    var list = state.plans.filter(function (p) {
      return state.filter === 'all' || p.status === state.filter;
    });

    var html = '<div class="wrap"><div class="detail__head"><div>' +
      '<h1 class="detail__title">내 기획안 저장소</h1>' +
      '<p class="detail__sub"><span>기획안 ' + total + '개</span><span>요청됨 ' + req + '</span><span>완료 ' + done + '</span></p></div>' +
      '<button class="btn btn--primary" data-act="new">+ 새 기획안</button></div>';

    if (state.tableMissing) {
      html += '<div class="notice" style="margin-top:16px"><span>저장소 테이블이 아직 없어요. Supabase SQL Editor에서 <b>supabase_setup.sql</b>을 실행해 주세요.</span></div>';
    } else if (state.listError) {
      html += '<div class="notice" style="margin-top:16px"><span>' + esc(state.listError) + '</span></div>';
    }

    html += '<div class="suggests" style="margin:16px 0 12px">' +
      [['all', '전체 ' + total], ['requested', '요청됨 ' + req], ['completed', '완료 ' + done]]
        .map(function (f) { return '<button class="suggest' + (state.filter === f[0] ? ' is-on' : '') + '" data-filter="' + f[0] + '">' + f[1] + '</button>'; }).join('') +
      '<button class="suggest" data-act="reload">새로고침</button></div>';

    if (!state.loaded) {
      html += '<div class="empty"><div class="empty__icon">⏳</div>불러오는 중…</div>';
    } else {
      var items = list.slice();
      html += items.length
        ? '<div class="plan-list">' + items.map(planItemHtml).join('') + '</div>'
        : '<div class="empty"><div class="empty__icon">📦</div>이 상태의 기획안은 아직 없어요.</div>';
      if (state.filter === 'all' && SAMPLE) {
        html += '<p class="section-title" style="margin:16px 0 8px">샘플</p><div class="plan-list">' + planItemHtml({
          id: 'sample', title: SAMPLE.title, status: 'completed', sample: true, created_at: SAMPLE.created_at
        }) + '</div>';
      }
    }
    html += '</div>';
    mainEl.innerHTML = html;
  }

  function planItemHtml(p) {
    var m = statusMeta(p.status, p);
    var thumb = p.sample ? '샘' : (p.title || '?').replace(/[\[\]]/g, '').trim().slice(0, 1);
    var meta = [];
    meta.push('<span class="pill ' + m.cls + '">' + (m.dot ? '<i class="pill__dot"></i>' : '') + m.label + '</span>');
    if (p.sample) meta.push('<span class="pill pill--sample">샘플</span>');
    if (p.sample) meta.push('<span>화면 미리보기용</span>');
    else if (p.created_at) meta.push('<span>' + fmtDay(p.created_at) + ' 요청</span>');
    if (!p.sample && window.Studio3) meta.push(window.Studio3.progressMini(p));
    if (p.updated_at && p.status === 'completed') meta.push('<span>' + fmtDate(p.updated_at) + ' 완성</span>');
    return '<button class="plan-item" data-plan="' + esc(p.id) + '">' +
      '<span class="plan-item__thumb">' + esc(thumb) + '</span>' +
      '<span class="plan-item__body">' +
        '<span class="plan-item__title">' + esc(p.title || '제목 없는 기획안') + '</span>' +
        '<span class="plan-item__meta">' + meta.join('') + '</span>' +
      '</span>' +
      '<svg class="plan-item__chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '</button>';
  }

  /* ── 위자드 ──────────────────────────────────────────────── */
  function renderWizard() {
    setCrumbs(['새 기획안', (state.wizard.step + 1) + '/' + STEPS.length]);
    window.StudioWizardAnswers = state.wizard.answers;
    var step = STEPS[state.wizard.step];
    var idx = state.wizard.step;
    var pct = Math.round(((idx + 1) / STEPS.length) * 100);

    var dots = STEPS.map(function (s, i) {
      return '<i class="progress__dot' + (i < idx ? ' is-done' : i === idx ? ' is-now' : '') + '"></i>';
    }).join('');

    var html = '<div class="wizard">' +
      '<div class="wizard__top">' +
        '<button class="wizard__back" data-act="wizard-exit">← 나가기</button>' +
        '<span class="wizard__counter">' + (idx + 1) + ' / ' + STEPS.length + '</span>' +
      '</div>' +
      '<div class="progress">' +
        '<div class="progress__bar"><div class="progress__fill" style="width:' + pct + '%"></div></div>' +
        '<div class="progress__dots">' + dots + '</div>' +
      '</div>' +
      '<div class="qcard">' +
        '<p class="qcard__no">STEP ' + (idx + 1) + '</p>' +
        '<h1 class="qcard__q">' + esc(step.q) + '</h1>' +
        (step.hint ? '<p class="qcard__hint">' + esc(step.hint) + '</p>' : '') +
        (step.diag ? '<p class="qcard__diag"><b>무료 진단</b> ' + esc(step.diag) + '</p>' : '') +
        '<div class="qcard__body">' + stepBodyHtml(step) + '</div>' +
      '</div>' +
      (step.key === 'hook'
        ? '<div class="hk-pick">' +
            '<p class="hk-pick__t"><b>업종별 후킹문구 330선에서 고르기</b><br>11개 업종 × 30개 문구에서 하나를 누르면 아래 첫 3초 문구 칸에 그대로 들어가요</p>' +
            '<button class="btn btn--soft btn--sm" data-act="open-hook-lib">🎯 330선 열기</button>' +
          '</div>'
        : '') +
      topicPickHtml(step.key) +
      recoBlockHtml(idx) +
      '<div class="wizard__foot">' +
        (idx > 0 ? '<button class="btn btn--line" data-act="wizard-prev">이전</button>' : '') +
        '<span class="spacer"></span>' +
        (step.type !== 'final' && step.type !== 'choice' && !step.def
          ? '<button class="skip" data-act="wizard-skip">건너뛰기</button>' : '') +
        (step.type === 'final'
          ? '<button class="btn btn--line cgb-wizard-btn" data-act="chatgpt-plan">🤖 챗GPT로 뽑기<span class="cgb-zero">피클 토큰 0</span></button>' +
            '<button class="btn btn--primary btn--lg" data-act="submit">' + iconSpark() + '피클에게 기획안 요청하기</button>'
          : '<button class="btn btn--primary" data-act="wizard-next">다음' + (idx === STEPS.length - 2 ? ' (마지막 확인)' : '') + ' →</button>') +
      '</div>' +
    '</div>';

    mainEl.innerHTML = html;
  }

  /* ── 따라 하기 쉬운 레퍼런스 추천 (업종·손님·영상 종류·말투) ──
     위자드 4·6·12·13단계에서, 그때까지 고른 답변으로 후보 3개를 추천합니다. */
  var RECO_STEPS = { 3: '영상 종류를 고르면 어울리는 구조부터 보여 드려요', 5: '손님 유형까지 반영해서 다시 골랐어요', 11: '말투까지 반영한 후보예요', 12: '지금 조건에 가장 가까운 레퍼런스예요 · 고르면 입력칸이 바로 채워집니다' };

  function recoBlockHtml(idx) {
    var RECO = window.RefReco;
    if (!RECO || RECO_STEPS[idx] == null) return '';
    var a = state.wizard.answers;
    var base = RECO.prefsFromBrief({ brand: a.brand, topic: a.topic, format: a.format, hook: a.hook, tone: a.tone });
    if (!base.tone && S(a.tone) === '신뢰감 있는 전문가 톤') base.tone = '지적형';
    return '<div class="reco-block"><p class="reco-block__why">' + esc(RECO_STEPS[idx]) + '</p>' +
      RECO.panelHtml('wizard', base, { count: 3 }) + '</div>';
  }

  function iconSpark() {
    return '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="margin-right:2px"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z" fill="currentColor"/><path d="M18 15.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="currentColor" opacity=".8"/></svg>';
  }

  function stepBodyHtml(step) {
    var v = answerOf(step);

    /* 선택지 카드 · 직접 입력 · 말로 하기 (3단계 모듈) */
    if (step.type !== 'final' && window.Studio3) {
      return window.Studio3.wizardBody(step, v);
    }

    if (step.type === 'choice') {
      return '<div class="choices' + (step.options.length > 3 ? ' choices--grid' : '') + '">' +
        step.options.map(function (o) {
          var on = S(v) === o.v;
          return '<button type="button" class="choice' + (on ? ' is-on' : '') + '" data-choose="' + esc(o.v) + '">' +
            '<span class="choice__emoji">' + o.e + '</span>' +
            '<span><span style="display:block">' + esc(o.v) + '</span>' +
            (o.d ? '<span style="display:block;font-size:11.8px;font-weight:500;color:' + (on ? '#7A6BE0' : '#8D89A3') + ';margin-top:1px">' + esc(o.d) + '</span>' : '') +
            '</span>' +
            '<span class="choice__check"><svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="M5 12.6l4.2 4.2L19 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          '</button>';
        }).join('') + '</div>';
    }

    if (step.type === 'text' || step.type === 'textarea' || step.type === 'final') {
      var field = step.type === 'final' ? 'extra' : step.key;
      var control = (step.type === 'text')
        ? '<input class="input" data-field="' + field + '" type="text" value="' + esc(v) + '" placeholder="' + esc(step.placeholder || '') + '" />'
        : '<textarea class="textarea" data-field="' + field + '" placeholder="' + esc(step.placeholder || '') + '">' + esc(v) + '</textarea>';

      var out = '';
      if (field === 'extra') {
        /* 최종 확인 화면 */
        var rows = STEPS.filter(function (s) { return s.key !== 'extra'; }).map(function (s) {
          var val = S(state.wizard.answers[s.key]).trim();
          var label = s.key === 'brand' ? '업종 · 브랜드' : s.key === 'topic' ? '주제' : s.key === 'format' ? '형식'
            : s.key === 'length' ? '길이' : s.key === 'audience' ? '타겟' : s.key === 'selling' ? '소구점'
            : s.key === 'hook' ? '첫 3초' : s.key === 'appearance' ? '출연' : s.key === 'sources' ? '소스·장소'
            : s.key === 'cta' ? 'CTA' : s.key === 'tone' ? '말투' : s.key === 'reference' ? '레퍼런스'
            : s.key === 'platform' ? '플랫폼' : s.key;
          return '<div class="review__row"><span class="review__k">' + esc(label) + '</span>' +
            '<span class="review__v' + (val ? '' : ' is-empty') + '">' + (val ? nl2br(val) : '건너뜀') + '</span></div>';
        }).join('');

        out += '<div style="display:grid;gap:8px;margin-bottom:18px">' +
          '<label class="field"><span class="field__label">기획안 제목 (저장소에 이 이름으로 쌓여요)</span>' +
          '<input class="input" data-field="__title" type="text" value="' + esc(state.wizard.title || wizardTitle()) + '" placeholder="기획안 제목" /></label>' +
          '</div>';
        out += '<p class="section-title" style="font-size:13.5px;margin-bottom:8px">요청 내용 확인</p>';
        out += '<div class="review">' + rows + '</div>';
        out += '<div style="margin-top:16px">' + control + '</div>';
        out += '<p class="hint" style="margin-top:12px">요청하면 저장소에 <b>요청됨</b>으로 저장되고, 피클이 채팅방에서 기획안을 채워 넣어요. 완성되면 이 앱에 <b>완료됨</b>으로 표시됩니다.</p>';
        out += '<div class="cgb-note">' +
          '<b>🤖 챗GPT로 바로 만들기 — 피클 토큰 0</b>' +
          '<p>피클을 거치지 않고 챗GPT(웹·앱)에서 기획안을 만들 수 있어요 · 아래 <b>🤖 챗GPT로 뽑기</b>를 누르면 14단계 답변과 마스터 규칙이 담긴 프롬프트가 나오고, 챗GPT 답변을 그대로 붙여넣으면 이 스튜디오에 <b>완료됨</b>으로 저장돼요</p>' +
        '</div>';
        return out;
      }

      out = control;
      if (step.suggests && step.suggests.length) {
        out += '<div class="suggests">' + step.suggests.map(function (s) {
          return '<button type="button" class="suggest" data-suggest="' + esc(s) + '">' + esc(s) + '</button>';
        }).join('') + '</div>';
      }
      return out;
    }
    return '';
  }

  function readWizardInputs() {
    mainEl.querySelectorAll('[data-field]').forEach(function (el) {
      var k = el.getAttribute('data-field');
      if (k === '__title') state.wizard.title = el.value;
      else state.wizard.answers[k] = el.value;
    });
  }

  function wizardNext() {
    var step = STEPS[state.wizard.step];
    readWizardInputs();
    if (step.type === 'choice') {
      var raw = S(state.wizard.answers[step.key]).trim();
      if (!raw) {
        toast('선택지를 고르거나 직접 입력해 주세요', { warn: true });
        var f = mainEl.querySelector('[data-field="' + step.key + '"]');
        if (f) f.focus();
        return;
      }
      state.wizard.answers[step.key] = raw;
    }
    if (state.wizard.step < STEPS.length - 1) {
      state.wizard.step += 1;
      renderWizard();
      mainEl.scrollIntoView({ block: 'start' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function wizardPrev() {
    readWizardInputs();
    if (state.wizard.step > 0) {
      state.wizard.step -= 1;
      renderWizard();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function wizardSkip() {
    var step = STEPS[state.wizard.step];
    readWizardInputs();
    state.wizard.answers[step.key] = '';
    state.wizard.step = Math.min(STEPS.length - 1, state.wizard.step + 1);
    renderWizard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function buildBrief() {
    var brief = {};
    STEPS.forEach(function (s) {
      if (s.key === 'extra') return;
      var v = S(state.wizard.answers[s.key]).trim();
      if (v) brief[s.key] = v;
      /* 한 단계에 딸린 추가 칸(고객 속마음 등)도 요청에 같이 담습니다 */
      A(s.extraFields).forEach(function (f) {
        var fv = S(state.wizard.answers[f.key]).trim();
        if (fv) brief[f.key] = fv;
      });
    });
    brief.extra = S(state.wizard.answers.extra).trim();
    return brief;
  }

  async function submitPlan(btn) {
    readWizardInputs();
    var cl = db();
    if (!cl) { toast('로그인이 필요해요', { warn: true }); return; }
    var title = S(state.wizard.title || wizardTitle()).trim().slice(0, 120);
    if (!title) title = '새 릴스 기획안';
    var brief = buildBrief();

    if (btn) { btn.disabled = true; btn.textContent = '저장하는 중…'; }
    var res = await cl.from(TABLE).insert({ title: title, status: 'requested', brief: brief }).select('id,title,status,brief,plan,created_at,updated_at').single();

    if (res.error) {
      var d = describeDbError(res.error);
      if (btn) { btn.disabled = false; btn.innerHTML = iconSpark() + '피클에게 기획안 요청하기'; }
      if (d.tableMissing) {
        state.tableMissing = true;
        openModal({
          title: '저장소가 아직 켜지지 않았어요',
          sub: 'Supabase 설정을 한 번만 해 주시면 바로 저장됩니다.',
          body: '<p style="font-size:13.5px;color:#3B3752;line-height:1.7">Supabase 대시보드 → <b>SQL Editor</b>에서 저장소에 들어 있는 <code style="background:#F4F1FE;padding:1px 5px;border-radius:5px">supabase_setup.sql</code> 내용을 실행해 주세요. 그 뒤 다시 <b>피클에게 기획안 요청하기</b>를 눌러 주세요.</p>' +
            '<p style="margin-top:10px;font-size:12.5px;color:#6E6A85">지금까지 고른 내용은 그대로 남아 있어요.</p>',
          foot: '<a class="btn btn--line" href="supabase_setup.sql" target="_blank" rel="noopener">SQL 파일 열기</a><button class="btn btn--primary" data-close="1">알겠어요</button>'
        });
      } else {
        toast(d.text, { warn: true, ms: 5200 });
      }
      return;
    }

    var row = res.data;
    toast('기획안을 넣었어요 · 피클 채팅방에 "방금 넣은 기획안 짜줘!"라고 알려주세요', { ms: 6500 });
    state.plans.unshift(row);
    state.view = 'detail';
    state.current = row;
    state.currentId = row.id;
    state.tab = 'brief';
    render();
    window.scrollTo({ top: 0 });
    if (!state.tableMissing) loadPlans();
  }

  /* ── 🤖 챗GPT로 뽑기 (피클 토큰 0) ───────────────────────────
     위자드 14단계 답변 · 요청 대기 기획안 · 완성된 기획안 모두에서
     프롬프트를 만들어 챗GPT로 넘기고, 돌아온 plan JSON을 저장합니다. */
  function openChatGPTPlan() {
    if (!window.ChatGPTBridge) {
      toast('챗GPT 연동을 불러오지 못했어요 · 새로고침해 주세요', { warn: true });
      return;
    }
    readWizardInputs();
    var inWizard = state.view === 'wizard';
    var cur = state.current || {};
    var editing = !inWizard && cur.id && !cur.sample;
    var brief = inWizard ? buildBrief() : O(cur.brief);
    var title = inWizard
      ? S(state.wizard.title || wizardTitle()).trim().slice(0, 120)
      : S(cur.title).trim().slice(0, 120);

    if (!Object.keys(brief).length) {
      toast('요청 내용이 비어 있어요 · 앞 단계를 먼저 채워 주세요', { warn: true });
      return;
    }

    window.ChatGPTBridge.openPlan({
      brief: brief,
      title: title || '새 릴스 기획안',
      save: async function (plan) {
        var cl = db();
        if (!cl) return { ok: false, error: '로그인이 필요해요 · 다시 로그인해 주세요' };

        if (editing) {
          var up = await cl.from(TABLE)
            .update({ plan: plan, status: 'completed' })
            .eq('id', cur.id)
            .select('id,title,status,brief,plan,created_at,updated_at')
            .single();
          if (up.error) return { ok: false, error: describeDbError(up.error).text };
          return { ok: true, row: up.data };
        }

        var ins = await cl.from(TABLE)
          .insert({ title: title || '새 릴스 기획안', status: 'completed', brief: brief, plan: plan })
          .select('id,title,status,brief,plan,created_at,updated_at')
          .single();
        if (ins.error) return { ok: false, error: describeDbError(ins.error).text };
        return { ok: true, row: ins.data };
      },
      onSaved: function (row) {
        if (!row || !row.id) { toast('🤖 챗GPT 기획안을 저장했어요', { ms: 3200 }); return; }
        state.plans = state.plans.filter(function (p) { return p.id !== row.id; });
        state.plans.unshift(row);
        state.view = 'detail';
        state.current = row;
        state.currentId = row.id;
        state.tab = 'plan';
        state.wizard = { step: 0, answers: {}, title: '' };
        render();
        window.scrollTo({ top: 0 });
        toast('🤖 챗GPT 기획안을 저장했어요 · 완료됨으로 바뀌었습니다', { ms: 3800 });
        loadPlans();
      }
    });
  }

  /* ── 상세 ────────────────────────────────────────────────── */
  function renderDetail() {
    var item = state.current;
    if (!item) { goHome(); return; }
    var title = item.title || '기획안';
    setCrumbs([item.sample ? '샘플' : '내 기획안', title.length > 22 ? title.slice(0, 22) + '…' : title]);

    var hasPlan = !!(item.plan && typeof item.plan === 'object' && Object.keys(item.plan).length);
    if (!hasPlan && state.tab !== 'brief') state.tab = 'brief';

    var sub = ['<span id="status-badge">' + badge(item.status, item) + '</span>'];
    if (item.sample) sub.push('<span class="pill pill--sample">샘플</span>');
    if (hasPlan && reviewStats(item)) sub.push('<span class="pill pill--line" id="review-pill" hidden></span>');
    if (item.created_at) sub.push('<span>' + fmtDate(item.created_at) + ' 요청</span>');
    if (hasPlan && item.updated_at) sub.push('<span>' + fmtDate(item.updated_at) + ' 완성</span>');

    var tabs = [
      ['plan', '기획안'],
      ['shoot', '촬영·편집'],
      ['spec', '외주서·규격'],
      ['review', '검수·레퍼런스'],
      ['brief', '요청 내용']
    ].filter(function (t) { return t[0] !== 'brief' || item.brief; });

    var html = '<div class="wrap">' +
      '<div class="detail__head">' +
        '<div style="min-width:0">' +
          '<h1 class="detail__title">' + esc(title) + '</h1>' +
          '<div class="detail__sub">' + sub.join('') + '</div>' +
        '</div>' +
        '<div class="detail-actions">' +
          '<button class="btn btn--line" data-act="back">← 목록</button>' +
          (item.sample ? '' : '<button class="btn btn--danger-soft" data-act="delete-plan">삭제</button>') +
        '</div>' +
      '</div>';

    if (state.detailError) {
      html += '<div class="notice" style="margin-top:14px"><span>' + esc(state.detailError) + '</span></div>';
    }

    if (item.sample) {
      html += '<div class="notice notice--sample" style="margin-top:14px"><span><b>샘플은 읽기 전용</b>이에요 · 화면을 둘러보는 용도라 보내기·수정·저장이 잠겨 있습니다. 내 기획안을 만들면 모든 버튼이 열립니다.</span></div>';
    }

    if (!hasPlan) {
      html += '<div style="margin-top:18px">' + waitingHtml(item) + '</div></div>';
      mainEl.innerHTML = html;
      return;
    }

    var adCount = 0;
    if (window.AdCheck && hasPlan) adCount = window.AdCheck.scanItem(item).total;

    html += '<div class="tabs" role="tablist">' + tabs.map(function (t) {
      return '<button class="tab' + (state.tab === t[0] ? ' is-on' : '') + '" data-tab="' + t[0] + '">' + t[1] +
        (t[0] === 'review' && adCount ? '<span class="tab__badge">' + adCount + '</span>' : '') + '</button>';
    }).join('') + '</div>';

    html += '<div class="tab-body">';
    if (state.tab === 'plan') html += planTabHtml(item);
    else if (state.tab === 'shoot') html += shootTabHtml(item);
    else if (state.tab === 'spec') html += (window.Studio3 ? window.Studio3.specTab(item) : shootTabHtml(item));
    else if (state.tab === 'review') html += reviewTabHtml(item);
    else html += briefTabHtml(item);
    html += '</div></div>';

    mainEl.innerHTML = html;
    syncReviewPill();
  }

  /* 대기(요청됨) */
  function waitingHtml(item) {
    var brief = O(item.brief);
    var rows = Object.keys(brief).filter(function (k) { return k !== 'extra' && S(brief[k]).trim(); }).map(function (k) {
      var label = ({ platform: '플랫폼', brand: '업종·브랜드', topic: '주제', format: '형식', length: '길이', audience: '타겟', mind: '고객 속마음', selling: '소구점', hook: '첫 3초', hookline: '첫 3초 문구', appearance: '출연', sources: '소스·장소', cta: 'CTA', tone: '말투', reference: '레퍼런스', extra: '추가 요청' })[k] || k;
      return '<div class="review__row"><span class="review__k">' + esc(label) + '</span><span class="review__v">' + nl2br(S(brief[k])) + '</span></div>';
    }).join('');

    return '<div class="waiting">' +
      (window.Studio3 ? window.Studio3.progressHtml(item) : '') +
      '<div class="waiting__card">' +
        '<div class="waiting__spinner" aria-hidden="true"></div>' +
        '<div>' +
          '<p class="waiting__title">기획안 요청이 접수됐어요</p>' +
          '<p class="waiting__desc">자동으로 완성되지는 않아요. 피클 채팅방에 아래 문장을 한 번 보내 주시면 작업해서 이 화면에 채워 넣습니다.</p>' +
          '<div class="waiting__code"><code>방금 넣은 기획안 짜줘!</code>' +
            '<button class="btn btn--line btn--sm" data-copy="방금 넣은 기획안 짜줘!">복사</button>' +
            '<button class="btn btn--line btn--sm" data-act="refresh-plan">새로고침</button>' +
          '</div>' +
          '<p class="waiting__desc" style="margin-top:12px">피클이 보내준 <b>plan JSON</b>을 그대로 붙여넣으면 기획안 탭이 바로 열립니다. 피클 토큰을 쓰지 않고 <b>🤖 챗GPT로 뽑기</b>를 눌러도 돼요</p>' +
          '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">' +
            '<button class="btn btn--soft btn--sm" data-act="paste-plan">기획안 JSON 붙여넣기</button>' +
            '<button class="btn btn--line btn--sm" data-act="chatgpt-plan">🤖 챗GPT로 뽑기 (피클 토큰 0)</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      (rows ? '<div><p class="section-title" style="margin-bottom:10px">보낸 요청 내용</p><div class="review">' + rows + '</div></div>' : '') +
      '</div>';
  }

  /* ── 탭 1 · 기획안 ───────────────────────────────────────── */
  /* 고객 속마음 · 릴스 커버 제목 — 기획안 요약과 외주서에서 같은 값을 씁니다 */
  function coverTitlesOf(item) {
    var p = O(item && item.plan);
    var sm = (typeof p.summary === 'string') ? {} : O(p.summary);
    var raw = A(p.cover_titles).length ? A(p.cover_titles) : A(sm.cover_titles);
    return raw.map(function (x) { return S(O(x).title || x); }).filter(function (x) { return !!x; });
  }
  function mindText(item) {
    var p = O(item && item.plan);
    var sm = (typeof p.summary === 'string') ? {} : O(p.summary);
    return S(p.customer_mind) || S(sm.customer_mind) || S(O(item && item.brief).mind);
  }

  function planTabHtml(item) {
    var p = O(item.plan);
    var sm = (typeof p.summary === 'string') ? { core_message: p.summary } : O(p.summary);
    var one = S(p.one_liner) || S(sm.core_message) || '';
    var format = S(p.format) || S(O(item.brief).format);
    var length = S(p.length) || S(O(item.brief).length);
    var ref = S(p.reference) || S(O(item.brief).reference);
    var platform = S(p.platform) || S(O(item.brief).platform);

    var chips = [];
    if (platform) chips.push('<span class="pill pill--line">' + esc(platform) + '</span>');
    if (format) chips.push('<span class="pill pill--line">' + esc(format) + '</span>');
    if (length) chips.push('<span class="pill pill--line">' + esc(length) + '</span>');
    if (ref) chips.push('<span class="pill pill--soft">' + esc(ref) + '</span>');
    if (S(sm.aspect)) chips.push('<span class="pill pill--line">' + esc(sm.aspect) + '</span>');

    var h = '';

    /* 상단 요약 카드 */
    h += '<section class="summary-card">' +
      '<p style="font-size:11.5px;font-weight:750;letter-spacing:.08em;color:#6C5CE7">기획안 요약</p>' +
      (one ? '<p class="summary-card__one">' + nl2br(one) + '</p>' : '<p class="summary-card__one" style="color:#8D89A3">한 줄 요약이 아직 비어 있어요.</p>') +
      (chips.length ? '<div class="summary-card__chips">' + chips.join('') + '</div>' : '') +
      '<div class="actions">' +
        (item.sample
          ? '<button class="btn btn--primary" disabled aria-disabled="true" title="샘플은 읽기 전용입니다">사장님께 보내기 · 샘플 잠금</button>'
          : '<button class="btn btn--primary" data-act="copy-boss">사장님께 보내기</button>') +
        '<button class="btn btn--line" data-act="copy-script">대본 복사</button>' +
        '<button class="btn btn--line" data-act="copy-caption">캡션+태그</button>' +
        '<button class="btn btn--line" data-act="open-spec">외주서 · 규격</button>' +
        '<button class="btn btn--line" data-act="open-outsourcing">외주서 보기</button>' +
      '</div>' +
    '</section>';

    /* 5단계 생성 진행 표시 (완성·진행 공통) */
    if (window.Studio3) h += window.Studio3.progressHtml(item, { compact: true });

    /* 광고 규정 · 과장 표현 검수 (대본 · 캡션 · 요약을 실시간으로) */
    if (window.AdCheck) h += window.AdCheck.panelHtml(item, { compact: true });

    /* 요약 섹션 */
    var rows = [];

    var devices = A(sm.reference_devices).map(function (d) {
      d = O(d);
      return '<div style="padding:8px 0;border-bottom:1px dashed #EDE9FE">' +
        '<b>' + esc(S(d.title)) + '</b>' +
        (S(d.reference) ? '<div style="margin-top:3px;font-size:12.8px;color:#6E6A85">레퍼런스 · ' + nl2br(S(d.reference)) + '</div>' : '') +
        (S(d.ours) ? '<div style="margin-top:3px;font-size:13px;color:#3B3752">내 대본 · ' + nl2br(S(d.ours)) + '</div>' : '') +
      '</div>';
    }).join('');
    if (!devices && S(sm.reference_devices)) devices = nl2br(S(sm.reference_devices));
    if (devices) rows.push(['살린 레퍼런스 장치', devices]);

    if (S(sm.core_message)) rows.push(['핵심 메시지', '<div class="quote">' + nl2br(sm.core_message) + '</div>']);

    var mind = mindText(item);
    if (mind) {
      rows.push(['고객 속마음', '<div class="mind">“' + nl2br(mind) + '”</div>' +
        '<div style="margin-top:4px;font-size:11.8px;color:#8D89A3">고객이 실제로 하는 말 · 3~10초 공감 구간 대사로 써요</div>']);
    }

    if (A(sm.selling_points).length) {
      rows.push(['핵심 소구점', '<ul class="bullets">' + A(sm.selling_points).map(function (s) {
        return '<li>' + nl2br(typeof s === 'string' ? s : S(O(s).text || s)) + '</li>';
      }).join('') + '</ul>']);
    }

    var hk = O(sm.hook3s);
    if (S(hk.line) || S(hk.screen) || S(hk.caption)) {
      rows.push(['첫 3초', '<div class="kv" style="border:0">' +
        (S(hk.line) ? '<div class="kv__row" style="padding:6px 0"><span class="kv__k" style="width:52px">말</span><span class="kv__v"><b>' + nl2br(hk.line) + '</b></span></div>' : '') +
        (S(hk.screen) ? '<div class="kv__row" style="padding:6px 0"><span class="kv__k" style="width:52px">화면</span><span class="kv__v">' + nl2br(hk.screen) + '</span></div>' : '') +
        (S(hk.caption) ? '<div class="kv__row" style="padding:6px 0;border-bottom:0"><span class="kv__k" style="width:52px">자막</span><span class="kv__v">' + nl2br(hk.caption) + '</span></div>' : '') +
      '</div>']);
    } else if (S(sm.hook3s) && typeof sm.hook3s === 'string') {
      rows.push(['첫 3초', nl2br(sm.hook3s)]);
    }

    if (S(sm.cta)) rows.push(['CTA', nl2br(sm.cta)]);

    if (A(sm.must_inserts).length) {
      rows.push(['필수 인서트', '<div class="tags">' + A(sm.must_inserts).map(function (s) {
        return '<span class="tag">' + esc(S(O(s).text || s)) + '</span>';
      }).join('') + '</div>']);
    }

    var th = O(sm.thumbnail);
    if (S(th.main) || S(th.sub)) {
      rows.push(['썸네일 문구', (S(th.main) ? '<div style="font-size:15px;font-weight:800;line-height:1.5">' + nl2br(th.main) + '</div>' : '') +
        (S(th.sub) ? '<div style="margin-top:4px;font-size:12.8px;color:#6E6A85">' + nl2br(th.sub) + '</div>' : '')]);
    } else if (S(sm.thumbnail)) {
      rows.push(['썸네일 문구', nl2br(sm.thumbnail)]);
    }

    var covers = coverTitlesOf(item);
    if (covers.length) {
      var coverOver = covers.some(function (t) { return S(t).length > 12; });
      rows.push(['릴스 커버 제목', '<ul class="bullets">' + covers.map(function (t) {
        var n = S(t).length;
        return '<li>' + esc(t) + ' <span class="charcount' + (n > 12 ? ' is-over' : '') + '">' + n + '자' + (n > 12 ? ' · 초과' : '') + '</span></li>';
      }).join('') + '</ul>' +
        '<div style="margin-top:4px;font-size:11.8px;color:' + (coverOver ? '#B42338' : '#8D89A3') + '">' + (coverOver ? '12자를 넘는 제목이 있어요 · 커버에 올리기 전에 줄여 주세요.' : '커버(썸네일)에 그대로 올리는 제목 · 2개 · 각 12자 이내') + '</div>']);
    }

    if (S(sm.aspect)) rows.push(['컷 비율', esc(sm.aspect)]);
    if (S(sm.outro)) rows.push(['마무리', nl2br(sm.outro)]);

    var extraKeys = Object.keys(sm).filter(function (k) {
      return ['reference_devices', 'core_message', 'customer_mind', 'selling_points', 'hook3s', 'cta', 'must_inserts', 'thumbnail', 'cover_titles', 'aspect', 'outro'].indexOf(k) < 0;
    });
    extraKeys.forEach(function (k) {
      var v = sm[k];
      if (!has(v)) return;
      rows.push([k, typeof v === 'object' ? bul(v) : nl2br(v)]);
    });

    if (rows.length) {
      h += '<section class="section"><div class="section__head"><h3>요약</h3></div>' +
        '<div class="kv">' + rows.map(function (r) {
          return '<div class="kv__row"><div class="kv__k">' + esc(r[0]) + '</div><div class="kv__v">' + r[1] + '</div></div>';
        }).join('') + '</div></section>';
    }

    /* 훅 바꾸기 · 5유형 비교표 (3단계 모듈) */
    if (window.Studio3) h += window.Studio3.hookPanel(item);

    /* 초반 15초 5단계 구조 — 대본과 겹쳐 보기 */
    if (window.HookKit) h += window.HookKit.fiveStepPanel(item);

    /* 대본 표 · 대사 클릭 인라인 수정 (3단계 모듈) */
    if (window.Studio3) h += window.Studio3.scriptTable(item);

    /* 캡션 · 해시태그 */
    var caption = S(p.caption);
    var tags = A(p.hashtags);
    if (caption || tags.length) {
      h += '<section class="section"><div class="section__head"><h3>캡션 · 해시태그</h3>' +
        (window.AdCheck ? window.AdCheck.badge(window.AdCheck.scanItem(item)) : '') +
        '<button class="btn btn--soft btn--sm" data-act="copy-caption">캡션+태그 복사</button>' +
        (caption ? '<button class="btn btn--line btn--sm" data-act="copy-caption-only">캡션만</button>' : '') +
        (tags.length ? '<button class="btn btn--line btn--sm" data-act="copy-tags">해시태그만</button>' : '') +
        '</div>' +
        '<div class="captionbox">' +
          (caption ? '<div class="captionbox__text">' + (window.AdCheck ? window.AdCheck.highlightAuto(caption) : nl2br(caption)) + '</div>' : '') +
          (tags.length ? '<div class="tags">' + tags.map(function (t) {
            var v = S(O(t).tag || t);
            return '<span class="tag">' + esc(v.charAt(0) === '#' ? v : '#' + v) + '</span>';
          }).join('') + '</div>' : '') +
        '</div></section>';
    }

    /* 썸네일 가이드 · 끝맺음/음악 */
    var tg = O(p.thumbnail_guide);
    var om = O(p.outro_music);
    if (S(tg.text) || S(tg.note) || S(om.outro) || S(om.music)) {
      var r2 = [];
      if (S(tg.text)) r2.push(['썸네일 문구', '<div style="font-size:15px;font-weight:800;line-height:1.5">' + nl2br(tg.text) + '</div>' + (S(tg.note) ? '<div style="margin-top:6px;font-size:12.8px;color:#6E6A85">' + nl2br(tg.note) + '</div>' : '')]);
      else if (S(tg.note)) r2.push(['썸네일 문구', nl2br(tg.note)]);
      if (S(om.outro)) r2.push(['마지막 멘트', nl2br(om.outro)]);
      if (S(om.music)) r2.push(['배경음악', nl2br(om.music)]);
      h += '<section class="section"><div class="section__head"><h3>썸네일 문구 가이드 · 끝맺음</h3></div>' +
        '<div class="kv">' + r2.map(function (r) {
          return '<div class="kv__row"><div class="kv__k">' + esc(r[0]) + '</div><div class="kv__v">' + r[1] + '</div></div>';
        }).join('') + '</div></section>';
    }

    /* 알 수 없는 최상위 키도 보여 주기(피클이 확장 필드를 넣었을 때) */
    var known = ['one_liner', 'format', 'length', 'reference', 'platform', 'summary', 'hook_candidates', 'script',
      'caption', 'hashtags', 'thumbnail_guide', 'outro_music', 'shots', 'prep', 'outsourcing', 'edit_spec', 'review',
      'cover_titles', 'customer_mind'];
    var unknowns = Object.keys(p).filter(function (k) { return known.indexOf(k) < 0 && has(p[k]); });
    if (unknowns.length) {
      h += '<section class="section"><div class="section__head"><h3>추가 메모</h3></div><div class="kv">' +
        unknowns.map(function (k) {
          var v = p[k];
          return '<div class="kv__row"><div class="kv__k">' + esc(k) + '</div><div class="kv__v">' +
            (typeof v === 'object' ? bul(v) : nl2br(v)) + '</div></div>';
        }).join('') + '</div></section>';
    }

    if (!h) h = '<div class="empty"><div class="empty__icon">📝</div>기획안 내용이 아직 비어 있어요.</div>';
    return h;
  }

  function bul(v) {
    if (Array.isArray(v)) {
      return '<ul class="bullets">' + v.map(function (x) {
        return '<li>' + (typeof x === 'object' ? esc(Object.values(O(x)).filter(has).join(' · ')) : nl2br(x)) + '</li>';
      }).join('') + '</ul>';
    }
    if (v && typeof v === 'object') {
      return '<div class="kv" style="border:0">' + Object.keys(v).filter(function (k) { return has(v[k]); }).map(function (k) {
        var val = v[k];
        return '<div class="kv__row" style="padding:6px 0"><span class="kv__k" style="width:104px">' + esc(k) + '</span>' +
          '<span class="kv__v">' + (typeof val === 'object' ? bul(val) : nl2br(val)) + '</span></div>';
      }).join('') + '</div>';
    }
    return nl2br(v);
  }

  /* ── 탭 2 · 촬영·편집 ────────────────────────────────────── */
  function shootTabHtml(item) {
    var p = O(item.plan);
    var h = '';

    var shots = A(p.shots);
    if (shots.length) {
      h += '<section class="section" style="margin-top:0"><div class="section__head"><h3>장면별 촬영 · 편집표</h3></div>' +
        '<div class="table-wrap"><div class="table-scroll"><table class="data" style="min-width:720px">' +
        '<thead><tr><th style="width:92px"># (시간)</th><th style="width:46%">촬영 — 화면 · 찍는 법 · 폰 · 디렉팅</th><th>장치 · 편집 — 장치 · 컷 · 자막 · 효과 · 전환 · 의도</th></tr></thead><tbody>' +
        shots.map(function (s, i) {
          s = (typeof s === 'string') ? { shoot: { screen: s } } : O(s);
          var sh = (typeof s.shoot === 'object') ? O(s.shoot) : { screen: s.shoot };
          var ed = (typeof s.edit === 'object') ? O(s.edit) : { device: s.edit };
          var no = S(s.no) || String(i + 1);
          var time = S(s.time);
          var shootCell = ['screen', 'how', 'phone', 'direction'].map(function (k) {
            if (!S(sh[k])) return '';
            return '<div><span class="shot-cell__label">' + ({ screen: '화면', how: '찍는 법', phone: '폰', direction: '디렉팅' })[k] + '</span> ' + nl2br(sh[k]) + '</div>';
          }).join('');
          var editCell = ['device', 'cut', 'caption', 'effect', 'transition', 'intent'].map(function (k) {
            if (!S(ed[k])) return '';
            return '<div><span class="shot-cell__label">' + ({ device: '장치', cut: '컷', caption: '자막', effect: '효과', transition: '전환', intent: '의도' })[k] + '</span> ' + nl2br(ed[k]) + '</div>';
          }).join('');
          return '<tr><td class="time">' + esc(no) + (time ? '<div style="font-weight:600;color:#6E6A85;font-size:11.5px;margin-top:2px">' + esc(time) + '</div>' : '') + '</td>' +
            '<td><div class="shot-cell">' + (shootCell || '—') + '</div></td>' +
            '<td><div class="shot-cell">' + (editCell || '—') + '</div></td></tr>';
        }).join('') + '</tbody></table></div></div></section>';
    }

    /* 촬영 · 편집 · 올리기 실전 팁 + 올리기 전 1분 확인표 */
    if (window.HookKit) h += window.HookKit.prodTipsHtml(item);

    /* 촬영 준비 */
    var prep = O(p.prep);
    var pr = [];
    if (A(prep.items).length) {
      pr.push(['준비물 체크리스트', '<div class="checklist checklist--prep">' + A(prep.items).map(function (x, i) {
        return '<label class="check"><input type="checkbox" data-check="prep-' + i + '"' + (item.sample ? ' disabled' : '') + '><span class="check__text">' + esc(S(O(x).text || x)) + '</span></label>';
      }).join('') + '</div>']);
    }
    if (S(prep.outfit)) pr.push(['의상', nl2br(prep.outfit)]);
    if (S(prep.background)) pr.push(['촬영 배경', nl2br(prep.background)]);
    if (A(prep.order).length) {
      pr.push(['촬영 순서', '<ol class="bullets bullets--num">' + A(prep.order).map(function (x) {
        return '<li>' + esc(S(O(x).text || x).replace(/^\s*\d+\s*[.)]\s*/, '')) + '</li>';
      }).join('') + '</ol>']);
    }
    if (A(prep.gear).length) {
      pr.push(['장비', '<ul class="bullets">' + A(prep.gear).map(function (x) {
        return '<li>' + esc(S(O(x).text || x)) + '</li>';
      }).join('') + '</ul>']);
    }
    if (pr.length) {
      h += '<section class="section"><div class="section__head"><h3>촬영 준비</h3></div><div class="kv">' +
        pr.map(function (r) {
          return '<div class="kv__row"><div class="kv__k">' + esc(r[0]) + '</div><div class="kv__v">' + r[1] + '</div></div>';
        }).join('') + '</div></section>';
    }

    /* 외주 */
    var out = O(p.outsourcing);
    if (S(out.shoot_script) || S(out.edit_script)) {
      h += '<section class="section"><div class="section__head"><h3>다른 사람에게 맡길 때</h3></div>' +
        '<div class="card" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">' +
          '<div style="flex:1;min-width:220px">' +
            '<p style="font-size:13.5px;font-weight:700">외주서를 그대로 복사해 보내면 됩니다</p>' +
            '<p class="hint" style="margin-top:3px">촬영 기사·편집자에게 전달할 규격과 장면 지시가 정리되어 있어요.</p>' +
          '</div>' +
          (S(out.shoot_script) ? '<button class="btn btn--soft" data-act="modal-outsource" data-which="shoot">촬영 외주서</button>' : '') +
          (S(out.edit_script) ? '<button class="btn btn--soft" data-act="modal-outsource" data-which="edit">편집 외주서</button>' : '') +
        '</div></section>';
    }

    /* 편집 규격 */
    var sp = O(p.edit_spec);
    var sr = [];
    if (S(sp.size)) sr.push(['규격', '<code>' + esc(sp.size) + '</code>']);
    if (S(sp.main_font)) sr.push(['메인 폰트', nl2br(sp.main_font)]);
    if (S(sp.accent_font)) sr.push(['강조 폰트', nl2br(sp.accent_font)]);
    if (A(sp.caption_rules).length) sr.push(['자막 규칙', '<ul class="bullets">' + A(sp.caption_rules).map(function (x) { return '<li>' + esc(S(O(x).text || x)) + '</li>'; }).join('') + '</ul>']);
    if (S(sp.music)) sr.push(['배경음악', nl2br(sp.music)]);
    if (S(sp.color)) sr.push(['색감', nl2br(sp.color)]);
    if (S(sp.cut_transition)) sr.push(['컷 · 전환 · 속도', nl2br(sp.cut_transition)]);
    if (S(sp.ending)) sr.push(['엔딩', nl2br(sp.ending)]);
    if (sr.length) {
      h += '<section class="section"><div class="section__head"><h3>편집 규격 한눈에 보기</h3></div><div class="spec">' +
        sr.map(function (r) {
          return '<div class="spec__row"><div class="spec__k">' + esc(r[0]) + '</div><div class="spec__v">' + r[1] + '</div></div>';
        }).join('') + '</div></section>';
    }

    if (!h) h = '<div class="empty"><div class="empty__icon">🎥</div>촬영·편집 정보가 아직 없어요.</div>';
    return h;
  }

  /* ── 탭 3 · 검수·레퍼런스 ───────────────────────────────── */
  function fixedReviewHtml(item) {
    var locked = !!(item && item.sample);
    var items = FIXED_REVIEW.map(function (x, i) { return { i: i, x: x }; });
    var groups = REVIEW_GROUPS.map(function (g) {
      return { g: g, items: items.filter(function (it) { return it.x.g === g; }) };
    }).filter(function (gr) { return gr.items.length; });
    var known = REVIEW_GROUPS;
    items.forEach(function (it) {
      if (known.indexOf(it.x.g) >= 0) return;
      var g = groups.filter(function (gr) { return gr.g === it.x.g; })[0];
      if (g) g.items.push(it);
      else groups.push({ g: it.x.g, items: [it] });
    });
    return '<section class="section"><div class="section__head"><h3>실전 검수 체크리스트</h3>' +
      '<span class="hint">첫 1초 · 무음 · 세이프존 · 분량 · 자막 · 사실 · 규정 · 납품</span></div>' +
      groups.map(function (gr) {
        return '<p class="check__group">' + esc(gr.g) + '</p><div class="checklist">' +
          gr.items.map(function (it) {
            return '<label class="check"><input type="checkbox" data-check="fixed-' + it.i + '"' + (locked ? ' disabled' : '') + '>' +
              '<span class="check__text">' + esc(it.x.t) + '</span></label>';
          }).join('') + '</div>';
      }).join('') + '</section>';
  }

  function reviewTabHtml(item) {
    var p = O(item.plan);
    var rv = O(p.review);
    var h = '';

    /* 광고 규정·과장 표현 검수 — 이 탭에서 가장 먼저 */
    if (window.AdCheck) h += window.AdCheck.panelHtml(item);
    h += fixedReviewHtml(item);

    /* 1초 컷 자가 진단 — 대본 스캔 결과 포함 */
    if (window.HookKit) h += window.HookKit.oneCutPanel(item);

    var hooks = A(rv.hook_checks);
    if (hooks.length) {
      h += '<section class="section" style="margin-top:0"><div class="section__head"><h3>구간별 후킹 검수</h3>' +
        '<span class="hint">첫 3초 · 기 · 승 · 전 · 결</span></div>' +
        '<div class="checklist">' + hooks.map(function (x, i) {
          x = O(x);
          return '<label class="check"><input type="checkbox" data-check="hook-' + i + '"' + (x.ok ? ' checked' : '') + (item.sample ? ' disabled' : '') + '>' +
            '<span class="check__text"><b style="color:#6C5CE7;font-weight:750">' + esc(S(x.section) || '구간') + '</b> · ' + nl2br(S(x.check || x.text)) + '</span></label>';
        }).join('') + '</div></section>';
    }

    var steps = A(rv.selling_point_steps);
    if (steps.length) {
      h += '<section class="section"><div class="section__head"><h3>소구점 · 맥락 7단계 체크</h3></div>' +
        '<div class="checklist">' + steps.map(function (x, i) {
          x = O(x);
          var title = S(x.step) || S(x.title);
          var check = S(x.check) || S(x.desc);
          return '<label class="check"><input type="checkbox" data-check="step-' + i + '"' + (item.sample ? ' disabled' : '') + '>' +
            '<span class="check__text"><b>' + esc(title) + '</b>' + (check ? '<br><span style="color:#6E6A85">' + esc(check) + '</span>' : '') + '</span></label>';
        }).join('') + '</div></section>';
    }

    var refs = A(rv.references);
    if (refs.length) {
      h += '<section class="section"><div class="section__head"><h3>참고 레퍼런스 분석</h3></div>';
      refs.forEach(function (r) {
        r = O(r);
        var acc = S(r.account);
        h += '<div class="ref-card" style="margin-bottom:12px">' +
          '<div class="ref-card__avatar">' + esc((acc || 'R').replace('@', '').slice(0, 2)) + '</div>' +
          '<div style="min-width:0;flex:1">' +
            '<p style="font-size:14.5px;font-weight:800">' + esc(acc || S(r.title) || '레퍼런스') + '</p>' +
            (S(r.description) ? '<p style="margin-top:4px;font-size:13px;color:#3B3752;line-height:1.65">' + nl2br(r.description) + '</p>' : '') +
            (A(r.cuts).length ? '<div class="table-wrap" style="margin-top:12px"><div class="table-scroll"><table class="data" style="min-width:520px">' +
              '<thead><tr><th style="width:132px">컷</th><th>레퍼런스에서 한 일</th><th>내 영상에 옮기기</th></tr></thead><tbody>' +
              A(r.cuts).map(function (c) {
                c = O(c);
                return '<tr><td class="time">' + esc(S(c.cut)) + '</td><td>' + nl2br(S(c.reference || c.ref)) + '</td>' +
                  '<td>' + nl2br(S(c.apply || c.ours)) + '</td></tr>';
              }).join('') + '</tbody></table></div></div>' : '') +
            (S(r.link) ? '<a class="btn btn--line btn--sm" style="margin-top:10px" href="' + esc(r.link) + '" target="_blank" rel="noopener">원본 영상 열기 ↗</a>' : '') +
          '</div></div>';
      });
      h += '</section>';
    }

    if (!h) h = '<div class="empty"><div class="empty__icon">🔍</div>검수·레퍼런스 정보가 아직 없어요.</div>';
    return h;
  }

  /* ── 탭 4 · 요청 내용 ───────────────────────────────────── */
  function briefTabHtml(item) {
    var b = O(item.brief);
    var labels = { platform: '플랫폼', brand: '업종 · 브랜드', topic: '주제', format: '형식', length: '길이', audience: '타겟', mind: '고객 속마음', selling: '핵심 소구점', hook: '첫 3초', hookline: '첫 3초 문구 (330선)', appearance: '출연', sources: '소스 · 장소', cta: 'CTA', tone: '말투', reference: '레퍼런스', extra: '추가 요청' };
    var order = ['platform', 'brand', 'topic', 'format', 'length', 'audience', 'mind', 'selling', 'hook', 'hookline', 'appearance', 'sources', 'cta', 'tone', 'reference', 'extra'];
    var rows = order.filter(function (k) { return has(b[k]); }).map(function (k) {
      return '<div class="kv__row"><div class="kv__k">' + esc(labels[k] || k) + '</div><div class="kv__v">' + nl2br(S(b[k])) + '</div></div>';
    });
    Object.keys(b).forEach(function (k) {
      if (order.indexOf(k) >= 0 || !has(b[k])) return;
      rows.push('<div class="kv__row"><div class="kv__k">' + esc(k) + '</div><div class="kv__v">' + nl2br(S(b[k])) + '</div></div>');
    });
    if (!rows.length) return '<div class="empty"><div class="empty__icon">📄</div>요청 내용이 없어요.</div>';
    return '<section class="section" style="margin-top:0"><div class="section__head"><h3>요청할 때 적은 내용</h3>' +
      '<button class="btn btn--line btn--sm" data-act="copy-brief">전체 복사</button>' +
      (item.sample ? '' : '<button class="btn btn--line btn--sm" data-act="paste-plan" style="margin-left:6px">기획안 JSON 수정</button>' +
        '<button class="btn btn--line btn--sm" data-act="chatgpt-plan" style="margin-left:6px">🤖 챗GPT로 다시 뽑기</button>') + '</div>' +
      '<div class="kv">' + rows.join('') + '</div></section>';
  }

  /* ── 텍스트 만들기(복사용) ──────────────────────────────── */
  function scriptText(item) {
    var p = O(item.plan);
    var head = item.title + (S(O(p.length)) ? ' (' + S(p.length) + ')' : '') + '\n\n';
    var lines = A(p.script).map(function (s, i) {
      s = (typeof s === 'string') ? { line: s } : O(s);
      var time = [S(s.time), S(s.section)].filter(Boolean).join(' · ');
      return (S(s.no) || (i + 1)) + '. ' + (time ? '[' + time + '] ' : '') + S(s.line || s.text);
    });
    return head + lines.join('\n');
  }

  function captionText(item) {
    var p = O(item.plan);
    var cap = S(p.caption);
    var tags = A(p.hashtags).map(function (t) {
      var v = S(O(t).tag || t);
      return v.charAt(0) === '#' ? v : '#' + v;
    }).join(' ');
    return (cap ? cap + '\n\n' : '') + tags;
  }

  function bossText(item) {
    var p = O(item.plan);
    var sm = O(p.summary);
    var out = [];
    out.push('[' + (item.title || '릴스 기획안') + ']');
    if (S(p.one_liner)) out.push('\n■ 한 줄 요약\n' + S(p.one_liner));
    var spec = [
      S(p.platform) && ('플랫폼 ' + S(p.platform)),
      S(p.format) && ('형식 ' + S(p.format)),
      S(p.length) && ('길이 ' + S(p.length)),
      S(p.reference) && ('레퍼런스 ' + S(p.reference))
    ].filter(Boolean).join(' · ');
    if (spec) out.push('\n■ 기본 정보\n' + spec);
    if (S(sm.core_message)) out.push('\n■ 핵심 메시지\n' + S(sm.core_message));
    var mind = mindText(item);
    if (mind) out.push('\n■ 고객 속마음\n"' + mind + '"');
    if (A(sm.selling_points).length) out.push('\n■ 핵심 소구점\n' + A(sm.selling_points).map(function (s) { return '· ' + S(O(s).text || s); }).join('\n'));
    var hk = O(sm.hook3s);
    if (S(hk.line) || S(hk.screen)) {
      out.push('\n■ 첫 3초\n' + [S(hk.line) && ('말: ' + S(hk.line)), S(hk.screen) && ('화면: ' + S(hk.screen)), S(hk.caption) && ('자막: ' + S(hk.caption))].filter(Boolean).join('\n'));
    }
    if (A(p.script).length) {
      out.push('\n■ 대본\n' + A(p.script).map(function (s, i) {
        s = (typeof s === 'string') ? { line: s } : O(s);
        return (S(s.no) || (i + 1)) + '. ' + (S(s.time) ? '[' + S(s.time) + '] ' : '') + S(s.line || s.text);
      }).join('\n'));
    }
    if (S(sm.cta)) out.push('\n■ CTA\n' + S(sm.cta));
    var covers = coverTitlesOf(item);
    if (covers.length) out.push('\n■ 릴스 커버 제목 (각 12자 이내)\n' + covers.map(function (t, i) { return (i + 1) + ') ' + t + (S(t).length > 12 ? ' (' + S(t).length + '자 · 12자 초과)' : ''); }).join('\n'));
    if (S(p.caption)) out.push('\n■ 캡션\n' + S(p.caption));
    if (A(p.hashtags).length) out.push('\n' + A(p.hashtags).map(function (t) { var v = S(O(t).tag || t); return v.charAt(0) === '#' ? v : '#' + v; }).join(' '));
    return out.join('\n');
  }

  /* ── 이벤트 ─────────────────────────────────────────────── */
  mainEl.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act],[data-plan],[data-tab],[data-filter],[data-choose],[data-suggest],[data-copy],[data-modal-copy],[data-tp-ind],[data-tp-topic]');
    if (!t) return;

    /* 복사 버튼(정적 텍스트) */
    if (t.hasAttribute('data-copy')) {
      copyText(t.getAttribute('data-copy'), '복사했어요');
      return;
    }

    /* 기획안 열기 */
    if (t.hasAttribute('data-plan')) {
      openPlanById(t.getAttribute('data-plan'));
      return;
    }

    /* 필터 */
    if (t.hasAttribute('data-filter')) {
      state.filter = t.getAttribute('data-filter');
      renderHome();
      return;
    }

    /* 탭 */
    if (t.hasAttribute('data-tab')) {
      state.tab = t.getAttribute('data-tab');
      renderDetail();
      mainEl.scrollIntoView({ block: 'start' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      var cur = state.current || {};
      if (cur.sample) replaceHash('#sample');
      else if (cur.id) replaceHash('#plan/' + encodeURIComponent(cur.id) + '/' + state.tab);
      return;
    }

    /* 위자드 선택 */
    if (t.hasAttribute('data-choose')) {
      var step = STEPS[state.wizard.step];
      state.wizard.answers[step.key] = t.getAttribute('data-choose');
      renderWizard();
      return;
    }

    /* 콘텐츠 주제 100선 — 업종 고르기 / 추천 주제 넣기 */
    if (t.hasAttribute('data-tp-ind')) {
      if (state.view !== 'wizard') return;
      readWizardInputs();
      state.wizard.topicPick = t.getAttribute('data-tp-ind');
      renderWizard();
      return;
    }
    if (t.hasAttribute('data-tp-topic')) {
      if (state.view !== 'wizard') return;
      readWizardInputs();
      state.wizard.answers.topic = t.getAttribute('data-tp-topic');
      if (state.wizard.step === 1) state.wizard.step = 2;
      renderWizard();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast('주제를 넣었어요 · 그대로 고쳐 써도 됩니다');
      return;
    }

    /* 추천 문구 */
    if (t.hasAttribute('data-suggest')) {
      var st = STEPS[state.wizard.step];
      var val = t.getAttribute('data-suggest');
      var f = mainEl.querySelector('[data-field="' + st.key + '"]');
      if (f) {
        var cur = f.value.trim();
        if (st.type === 'textarea' && cur && cur.indexOf(val) < 0) f.value = cur + ', ' + val;
        else f.value = val;
        state.wizard.answers[st.key] = f.value;
        f.focus();
        try { f.setSelectionRange(f.value.length, f.value.length); } catch (err) {}
        f.dispatchEvent(new Event('input', { bubbles: true }));
      }
      return;
    }

    var act = t.getAttribute('data-act');
    if (!act) return;

    switch (act) {
      case 'new': startWizard(); break;
      case 'open-hook-lib':
        readWizardInputs();
        window.__hookPickFromWizard = true;
        goHooks();
        break;
      case 'sample':
        if (SAMPLE) openDetail(sampleCopy());
        else toast('샘플이 없어요', { warn: true });
        break;
      case 'open-saved': goPlans(); break;
      case 'reload': loadPlans(); toast('새로고침했어요', { ms: 1600 }); break;
      case 'back': goPlans(); break;
      case 'delete-plan': deletePlan((state.current || {}).id, t); break;
      case 'wizard-exit':
        readWizardInputs();
        goHome();
        break;
      case 'wizard-next': wizardNext(); break;
      case 'wizard-prev': wizardPrev(); break;
      case 'wizard-skip': wizardSkip(); break;
      case 'submit': submitPlan(t); break;
      case 'chatgpt-plan': openChatGPTPlan(); break;
      case 'refresh-plan':
        if (state.currentId && state.currentId !== 'sample') openPlanById(state.currentId);
        break;
      case 'paste-plan': {
        var cur = state.current || {};
        if (!cur.id || cur.sample) { toast('샘플에는 붙여넣을 수 없어요', { warn: true }); break; }
        var current = cur.plan ? JSON.stringify(cur.plan, null, 2) : '';
        openModal({
          title: '기획안 JSON 붙여넣기',
          sub: '피클이 보낸 plan JSON을 그대로 넣으면 완료됨으로 바뀌고 기획안 탭이 열려요',
          body: '<textarea class="textarea" id="plan-json" spellcheck="false" style="min-height:300px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px">' + esc(current) + '</textarea>' +
            '<p class="hint" style="margin-top:8px">키 이름은 저장소의 README(plan JSON 구조)와 같으면 됩니다. 모르는 키도 \u201c추가 메모\u201d로 보여 줘요.</p>',
          foot: '<button class="btn btn--line" data-close="1">취소</button>' +
            '<button class="btn btn--primary" data-save-plan="1">저장하고 완료로 바꾸기</button>'
        });
        break;
      }
      case 'copy-script':
        copyText(scriptText(state.current || {}), '대본을 복사했어요');
        break;
      case 'copy-caption':
        copyText(captionText(state.current || {}), '캡션과 해시태그를 복사했어요');
        break;
      case 'copy-caption-only':
        copyText(S(O((state.current || {}).plan).caption), '캡션만 복사했어요');
        break;
      case 'copy-tags': {
        var tags = A(O((state.current || {}).plan).hashtags).map(function (t) {
          var v = S(O(t).tag || t);
          return v.charAt(0) === '#' ? v : '#' + v;
        }).join(' ');
        copyText(tags, '해시태그만 복사했어요');
        break;
      }
      case 'open-spec':
        state.tab = 'spec';
        renderDetail();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'go-saved': goPlans(); break;
      case 'copy-boss': {
        if ((state.current || {}).sample) { toast('샘플은 읽기 전용이에요 · 보내기는 내 기획안에서만 됩니다', { warn: true }); break; }
        var bossItem = state.current || {};
        var rs = reviewStats(bossItem);
        var adN = window.AdCheck ? window.AdCheck.scanItem(bossItem).total : 0;
        var caution = '';
        if (rs && rs.done < rs.total) caution += '<p class="hint" style="margin-bottom:10px;color:#B42338">검수가 ' + rs.done + '/' + rs.total + '까지만 끝났어요 · 보내기 전에 검수·레퍼런스 탭을 확인해 주세요.</p>';
        if (adN) caution += '<p class="hint" style="margin-bottom:10px;color:#B42338">광고 규정 자동 검사에서 주의 ' + adN + '건이 있어요 · 문구를 고친 뒤 보내는 게 안전해요.</p>';
        openModal({
          title: '사장님께 보내기',
          sub: '아직 전송되지 않았어요 · 복사한 뒤 카톡·문자에 붙여넣어 보내세요',
          body: caution + '<pre class="sheet" id="sheet-boss">' + esc(bossText(bossItem)) + '</pre>',
          foot: '<button class="btn btn--line" data-close="1">닫기</button>' +
            '<button class="btn btn--primary" data-modal-copy="sheet-boss" data-copy-msg="사장님께 보낼 정리본을 복사했어요">전체 복사</button>'
        });
        break;
      }
      case 'copy-boss-now':
        copyText(bossText(state.current || {}), '사장님께 보낼 정리본을 복사했어요');
        break;
      case 'copy-brief': {
        var b = O((state.current || {}).brief);
        var labels = { platform: '플랫폼', brand: '업종 · 브랜드', topic: '주제', format: '형식', length: '길이', audience: '타겟', selling: '핵심 소구점', hook: '첫 3초', appearance: '출연', sources: '소스 · 장소', cta: 'CTA', tone: '말투', reference: '레퍼런스', extra: '추가 요청' };
        copyText(Object.keys(b).filter(function (k) { return has(b[k]); }).map(function (k) {
          return (labels[k] || k) + ': ' + S(b[k]);
        }).join('\n'), '요청 내용을 복사했어요');
        break;
      }
      case 'open-outsourcing':
        openModal({
          title: '외주서 보기',
          sub: '촬영·편집을 다른 사람에게 맡길 때 그대로 보내면 됩니다',
          body: outsourceBody(state.current || {}),
          foot: '<button class="btn btn--line" data-close="1">닫기</button>'
        });
        break;
      case 'modal-outsourcing': break;
      case 'modal-outsource': {
        var which = t.getAttribute('data-which');
        var out = O(O((state.current || {}).plan).outsourcing);
        var text = which === 'shoot' ? S(out.shoot_script) : S(out.edit_script);
        openModal({
          title: which === 'shoot' ? '촬영 외주서' : '편집 외주서',
          sub: '복사해서 그대로 전달해 주세요',
          body: '<pre class="sheet" id="sheet-text">' + esc(text) + '</pre>',
          foot: '<button class="btn btn--line" data-close="1">닫기</button>' +
            '<button class="btn btn--primary" data-modal-copy="sheet-text" data-copy-msg="외주서를 복사했어요">외주서 복사</button>'
        });
        break;
      }
    }
  });

  mainEl.addEventListener('input', function (e) {
    var el = e.target.closest('[data-field]');
    if (!el) return;
    var k = el.getAttribute('data-field');
    if (k === '__title') state.wizard.title = el.value;
    else state.wizard.answers[k] = el.value;
  });

  mainEl.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    if (state.view !== 'wizard') return;
    var step = STEPS[state.wizard.step];
    if (step.type === 'text' && e.target.matches('[data-field]')) {
      e.preventDefault();
      wizardNext();
    }
    if (step.type === 'final' && (e.metaKey || e.ctrlKey) && e.target.matches('[data-field]')) {
      e.preventDefault();
      var btn = mainEl.querySelector('[data-act="submit"]');
      if (btn) submitPlan(btn);
    }
  });

  function outsourceBody(item) {
    var out = O(O(item.plan).outsourcing);
    var parts = [];
    if (S(out.shoot_script)) {
      parts.push('<p class="section-title" style="font-size:13.5px;margin:0 0 8px">촬영 외주서</p>' +
        '<pre class="sheet" id="sheet-shoot">' + esc(out.shoot_script) + '</pre>');
    }
    if (S(out.edit_script)) {
      parts.push('<p class="section-title" style="font-size:13.5px;margin:16px 0 8px">편집 외주서</p>' +
        '<pre class="sheet" id="sheet-edit">' + esc(out.edit_script) + '</pre>');
    }
    if (!parts.length) return '<div class="empty">외주서가 아직 없어요.</div>';
    return parts.join('');
  }

  /* 검수 체크 상태는 브라우저에만 남깁니다(기획안 데이터는 건드리지 않음) */
  mainEl.addEventListener('change', function (e) {
    var cb = e.target.closest('input[type="checkbox"][data-check]');
    if (!cb) return;
    if (state.current && state.current.sample) { cb.checked = !cb.checked; toast('샘플은 읽기 전용이에요', { warn: true }); return; }
    try {
      localStorage.setItem(checkKey(state.current, cb.getAttribute('data-check')), cb.checked ? '1' : '0');
    } catch (err) {}
    var before = reviewStats(state.current || {});
    syncReviewPill();
    var after = reviewStats(state.current || {});
    if (after && before && after.done === after.total && before.done !== before.total) {
      toast('검수 항목을 모두 확인했어요 · 기획안 완료 상태와 맞췄습니다', { ms: 3600 });
    }
  });

  /* 사이드바 nav */
  document.querySelectorAll('.nav__item').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = b.getAttribute('data-nav');
      if (n === 'home') { goHome(); }
      else if (n === 'plans') { goPlans(); }
      else if (n === 'sample') { if (SAMPLE) openDetail(sampleCopy()); }
      else if (n === 'lp') {
        state.view = 'landing';
        setNav('lp');
        if (window.Landing) window.Landing.open('home');
        else toast('랜딩페이지 모듈을 불러오지 못했어요 · 새로고침해 주세요', { warn: true });
        setHash('#landing');
      }
      else if (n === 'reels') { goReels(); }
      else if (n === 'hooks') { goHooks(); }
      else if (n === 'lp-projects' || n === 'lp-samples') {
        state.view = 'landing';
        setNav(n);
        if (window.Landing) window.Landing.open(n === 'lp-samples' ? 'samples' : 'projects');
        setHash(n === 'lp-samples' ? '#landing-refs' : '#landing-saved');
      }
      setSidebar(false);
    });
  });
  var newBtn = document.getElementById('btn-new');
  if (newBtn) newBtn.addEventListener('click', startWizard);

  /* 랜딩페이지 화면이 사이드바 강조를 바꿀 때 씁니다 */
  window.StudioSetNav = setNav;

  /* ── 콘텐츠 주제 100선 — 위자드 업종·주제 추천 ─────────────
     업종을 고르면 눈길(01~03) → 정들기(04~07) → 발걸음(08~10) 순서로
     추천 주제를 칩으로 보여 주고, 한 번 누르면 주제 칸에 들어갑니다. */
  var TOPIC_INFER = [
    { id: 'bakery', re: /베이커리|빵집|제과|케이크|빵/ },
    { id: 'cafe', re: /카페|커피|브런치|에스프레소/ },
    { id: 'food', re: /음식점|식당|맛집|레스토랑|한식|분식|국밥|고깃집|술집|포차|치킨|피자/ },
    { id: 'hair', re: /미용실|헤어|살롱|바버|펌|커트/ },
    { id: 'nail', re: /네일|속눈썹|래쉬|왁싱|아트/ },
    { id: 'skin', re: /피부|에스테틱|관리실|피부과/ },
    { id: 'pilates', re: /필라테스|pt|헬스|요가|짐|퍼스널|크로스핏/ },
    { id: 'flower', re: /꽃|플라워|화원/ },
    { id: 'academy', re: /학원|공부방|과외|교육|클래스|아카데미/ },
    { id: 'shop', re: /쇼핑몰|스토어|온라인|판매|쇼핑|스마트스토어/ }
  ];
  var TOPIC_SPAN = [[0, 3, '눈길', '01–03'], [3, 7, '정들기', '04–07'], [7, 10, '발걸음', '08–10']];

  function topicData() { return window.SFR_TOPICS100 || null; }
  function industryById(id) {
    var D = topicData();
    if (!D) return null;
    for (var i = 0; i < D.industries.length; i++) if (D.industries[i].id === id) return D.industries[i];
    return null;
  }
  function inferIndustry(text) {
    var t = S(text).toLowerCase();
    if (!t) return '';
    for (var i = 0; i < TOPIC_INFER.length; i++) if (TOPIC_INFER[i].re.test(t)) return TOPIC_INFER[i].id;
    return '';
  }
  function topicIndustryNow() {
    var w = state.wizard || {};
    var picked = w.topicPick ? industryById(w.topicPick) : null;
    if (picked) return picked;
    var guessed = inferIndustry(S((w.answers || {}).brand));
    return industryById(guessed);
  }

  function topicPickHtml(stepKey) {
    var D = topicData();
    if (!D || (stepKey !== 'brand' && stepKey !== 'topic')) return '';
    var w = state.wizard || {};
    var cur = topicIndustryNow();

    var chips = D.industries.map(function (ind) {
      var on = cur && cur.id === ind.id;
      return '<button type="button" class="tp-tbtn tp-tbtn--ind' + (on ? ' is-on' : '') + '" data-tp-ind="' + esc(ind.id) + '">' +
        esc(ind.name) + '</button>';
    }).join('');

    var body = '';
    if (stepKey === 'topic' && cur) {
      var picked = S((w.answers || {}).topic).trim();
      body = '<div class="tp-pick__stages">' + TOPIC_SPAN.map(function (sp, si) {
        var items = (cur.topics || []).slice(sp[0], sp[1]);
        return '<div class="tp-pick__stage">' +
          '<p class="tp-pick__stagehead"><span class="tp-stage__dot tp-dot--' + (si + 1) + '" aria-hidden="true"></span>' +
            '<b>' + esc(sp[2]) + '</b><i>' + esc(sp[3]) + '</i></p>' +
          '<div class="tp-pick__btns">' + items.map(function (t) {
            return '<button type="button" class="tp-tbtn' + (picked === t ? ' is-on' : '') + '" data-tp-topic="' + esc(t) + '">' + esc(t) + '</button>';
          }).join('') + '</div>' +
        '</div>';
      }).join('') + '</div>';
    }

    return '<div class="tp-pick">' +
      '<div class="tp-pick__head">' +
        '<b>📚 콘텐츠 주제 100선에서 고르기</b>' +
        '<span>' + (stepKey === 'brand'
          ? '업종을 고르면 다음 주제 단계에서 그 업종 주제 10개를 보여 드려요'
          : '눈길 → 정들기 → 발걸음 순서 · 누르면 위 주제 칸에 들어가요') + '</span>' +
      '</div>' +
      '<div class="tp-pick__chips">' + chips + '</div>' +
      body +
    '</div>';
  }

  /* 라이브러리에서 주제를 골라 바로 기획안 첫 화면으로 */
  window.StudioStartFromTopic = function (topic, indName, indId) {
    var t = S(topic).trim();
    if (!t) return;
    var answers = { platform: '인스타그램 릴스', topic: t };
    var nm = S(indName).trim();
    if (nm) answers.brand = nm;
    if (window.Landing) window.Landing.close();
    state.view = 'wizard';
    state.wizard = { step: 2, answers: answers, title: '', topicPick: S(indId) };
    setNav('new');
    setSidebar(false);
    render();
    mainEl.scrollTop = 0;
    window.scrollTo({ top: 0 });
    setHash('#new');
    toast('「' + (nm || '고른') + '」 주제를 넣었어요 · 브랜드명만 더하면 됩니다', { ms: 3400 });
  };

  /* 추천 카드의 [다른 후보 다시 추천] → 위자드만 다시 그립니다 */
  if (window.RefReco) {
    window.RefReco.setRerender('wizard', function () {
      if (state.view !== 'wizard') return;
      readWizardInputs();
      renderWizard();
    });
  }

  /* 다른 모듈(터진 릴스 레퍼런스)이 쓰는 화면 도구 */
  window.StudioUI = {
    setNav: setNav,
    setCrumbs: setCrumbs,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    setTopCount: function (t) { if (topCountEl) topCountEl.textContent = t; }
  };

  /* 후킹 330선에서 [이 후킹으로 기획안 시작] → 첫 3초 재료로 위자드에 넣기 */
  window.StudioStartFromHook = function (text, ind) {
    var t = S(text).trim();
    if (!t) return;
    var resume = !!window.__hookPickFromWizard;
    window.__hookPickFromWizard = false;
    if (state.view === 'wizard') {
      readWizardInputs();
      resume = true;
    }
    if (resume && state.wizard && state.wizard.answers) {
      state.wizard.answers.hookline = t;
      if (!S(state.wizard.answers.hook).trim()) state.wizard.answers.hook = 'AI 추천';
      state.view = 'wizard';
      setNav('new');
      render();
      window.scrollTo({ top: 0 });
      setHash('#new');
      toast('고른 후킹 문구를 첫 3초 재료로 넣었어요 · 그대로 고쳐 써도 됩니다', { ms: 3000 });
      return;
    }
    state.view = 'wizard';
    state.wizard = {
      step: 0,
      answers: { platform: '인스타그램 릴스', hook: 'AI 추천', hookline: t },
      title: ''
    };
    setNav('new');
    setSidebar(false);
    if (window.Landing) window.Landing.close();
    render();
    mainEl.scrollTop = 0;
    window.scrollTo({ top: 0 });
    setHash('#new');
    toast('「' + (ind && ind.name ? ind.name + '」' : '') + ' 후킹 문구를 첫 3초 재료로 넣었어요', { ms: 3200 });
  };

  /* 추천 카드의 [이 후보로 채우기] → 지금 보던 위자드 단계에 그대로 반영 (수정 가능) */
  document.addEventListener('reco:apply', function (e) {
    if (!e.detail || !e.detail.ref) return;
    if (e.detail.ctx && e.detail.ctx !== 'wizard') return;
    if (state.view !== 'wizard') return;
    applyRefToWizard(e.detail.ref);
  });
  document.addEventListener('reco:open', function (e) {
    if (state.view !== 'wizard') return;
    if (!e.detail || !e.detail.ref) return;
    openRefPreview(e.detail.ref);
  });

  function applyRefToWizard(ref) {
    closeModal();
    readWizardInputs();
    var plan = ref.plan || {};
    var a = state.wizard.answers;
    a.topic = plan.topic || ref.title || a.topic;
    a.format = plan.format || ref.fmt || a.format || '알려 주기';
    a.length = plan.length || a.length || '30초';
    a.hook = plan.hook || ref.tone || a.hook || 'AI 추천';
    a.reference = ref.title + ' · ' + (ref.subType || '') + ' · ' + (ref.cat || '');
    a.extra = '레퍼런스 「' + ref.title + '」(' + (ref.subType || ref.cat || '구조') + ')의 4단계 구조(01 후킹 → 02 문제/공감 → 03 해결/증거 → 04 CTA)를 그대로 따릅니다. 레퍼런스 대사는 그대로 쓰지 말고 우리 가게 상황으로 다시 써 주세요.';
    if (!S(state.wizard.title).trim()) state.wizard.title = a.topic;
    renderWizard();
    toast('레퍼런스 「' + ref.title + '」 구조를 입력칸에 채웠어요 · 그대로 고쳐 쓸 수 있습니다', { ms: 3600 });
  }

  /* 추천 카드의 [구조 보기] — 위자드를 떠나지 않고 4단계 구조만 봅니다 */
  function openRefPreview(ref) {
    var steps = A(ref.steps).map(function (s) {
      s = O(s);
      return '<li class="rref-step"><span class="rref-step__k">' + esc(S(s.k)) + '</span>' +
        '<div class="rref-step__b"><p class="rref-step__name">' + esc(S(s.name)) + '</p>' +
        '<p class="rref-step__line">' + esc(S(s.line)) + '</p>' +
        '<p class="rref-step__why">' + esc(S(s.why)) + '</p></div></li>';
    }).join('');
    var m = (window.RefReco ? window.RefReco.meta(ref.id) : {}) || {};
    var refLink = linkOf(ref);
    openModal({
      title: ref.title,
      sub: (ref.subType || '') + ' · ' + (ref.cat || '') + ' · ' + (ref.len || ''),
      body: '<div class="rref-detail"><div class="rref-detail__hero" data-cat="' + esc(ref.cat) + '">' +
        '<p class="rref-detail__hook">' + nl2br(ref.hook) + '</p>' +
        '<p class="rref-detail__meta">' + esc(ref.scenes) + '장면 · ' + esc(ref.len) + ' · ' + esc(ref.fmt) + ' · ' + esc(ref.tone) + ' 훅</p></div>' +
        '<div class="reco-detail__row"><span class="reco-ease ' + (m.ease === '쉬움' ? 'is-easy' : m.ease === '도전' ? 'is-hard' : 'is-mid') + '">' + esc(m.ease || '보통') + '</span>' +
        '<span class="reco-shoot"><b>촬영 조건</b> ' + esc(m.shoot || '휴대폰 세로 촬영') + '</span></div>' +
        (refLink
          ? '<p class="rref-detail__src"><a class="sx-src-link" href="' + esc(refLink) + '" target="_blank" rel="noopener noreferrer">▶ 원문 보기</a></p>'
          : '<p class="rref-detail__src">원문 링크 없음 · 구조 분석만 제공돼요 <button type="button" class="rare-hero__addlink" data-ref-link-add="' + esc(ref.id) + '" data-ref-link-ctx="preview">주소 넣기</button></p>') +
        '<h3 class="rref-h3">4단계 구조</h3><ol class="rref-steps">' + steps + '</ol>' +
        (S(ref.tip) ? '<div class="rref-tipbox"><p class="rref-tipbox__t">내 업종에 적용한다면</p><p class="rref-tipbox__d">' + esc(ref.tip) + '</p></div>' : '') +
        '</div>',
      foot: '<button class="btn btn--primary" data-reco-apply="' + esc(ref.id) + '" data-reco-ctx="wizard">이 후보로 채우기</button>' +
        '<button class="btn btn--line" data-close="1">닫기</button>'
    });
  }

  /* 레퍼런스 상세의 [이 구조로 기획안 만들기] → 14단계 위자드에 자동 채움 */
  window.StudioStartFromRef = function (ref) {
    if (!ref) return;
    var plan = ref.plan || {};
    var answers = {
      platform: '인스타그램 릴스',
      topic: plan.topic || ref.title || '',
      format: plan.format || ref.fmt || '알려 주기',
      length: plan.length || '30초',
      hook: plan.hook || ref.tone || 'AI 추천',
      reference: (ref.title || '') + ' · ' + (ref.cat || '') + (ref.views ? ' (조회 ' + ref.views + ')' : ''),
      extra: '레퍼런스의 4단계 구조(01 후킹 → 02 문제/공감 → 03 해결/증거 → 04 CTA)를 그대로 따릅니다. 레퍼런스 대사는 그대로 쓰지 말고 우리 가게 상황으로 다시 써 주세요.'
    };
    state.view = 'wizard';
    state.wizard = { step: 0, answers: answers, title: answers.topic };
    setNav('new');
    setSidebar(false);
    closeModal();
    render();
    mainEl.scrollTop = 0;
    toast('레퍼런스 구조를 불러왔어요 · 14단계 위자드', { ms: 2400 });
  };

  /* ── 시작 ────────────────────────────────────────────────── */
  /* ── 기획안 저장(대본·훅 수정 반영) ─────────────────────── */
  async function savePlanItem(item) {
    var target = item || state.current;
    if (!target || target.sample || !target.id) return false;
    if (!target.plan) return false;
    var cl = db();
    if (!cl) { toast('로그인이 필요해요', { warn: true }); return false; }
    var res = await cl.from(TABLE).update({ plan: target.plan }).eq('id', target.id).select('id,updated_at').maybeSingle();
    if (res.error) {
      var d = describeDbError(res.error);
      toast(d.text, { warn: true, ms: 5200 });
      return false;
    }
    if (res.data && res.data.updated_at) target.updated_at = res.data.updated_at;
    var idx = state.plans.findIndex(function (p) { return p.id === target.id; });
    if (idx >= 0) state.plans[idx] = target;
    return true;
  }

  /* ── 3단계 모둘(선택지 카드·진행 표시·대본 표·훅·외주서) ── */
  if (window.Studio3) {
    window.Studio3.init({
      toast: toast,
      copyText: copyText,
      openModal: openModal,
      closeModal: closeModal,
      current: function () { return state.current; },
      rerender: function () { if (state.view === 'detail') renderDetail(); else render(); },
      savePlan: savePlanItem,
      goSaved: goPlans
    });
  }

  function boot() {
    var auth = window.PickleAuth;
    if (!auth) { console.warn('[app] auth 모듈 없음'); return; }

    if (!auth.required) {
      /* 설정이 없으면 미리보기 */
      whenReady();
      return;
    }

    auth.onChange(function (session) {
      state.session = session;
      if (session) {
        var app = document.getElementById('app');
        app.setAttribute('aria-hidden', 'false');
        document.documentElement.classList.remove('is-locked', 'is-booting');
        if (whoEl) whoEl.textContent = (session.user && session.user.email) || '로그인됨';
        loadPlans().then(function () { applyHash(); });
        watchPlans();
      } else {
        state.session = null;
        state.loaded = false;
        state.plans = [];
        var app2 = document.getElementById('app');
        app2.setAttribute('aria-hidden', 'true');
        mainEl.innerHTML = '';
        if (realtimeChannel) { try { realtimeChannel.unsubscribe(); } catch (e) {} realtimeChannel = null; }
      }
    });
    if (auth.getSession) {
      auth.getSession().then(function (session) {
        if (session && !state.session) {
          state.session = session;
          var app3 = document.getElementById('app');
          app3.setAttribute('aria-hidden', 'false');
          document.documentElement.classList.remove('is-locked', 'is-booting');
          if (whoEl) whoEl.textContent = (session.user && session.user.email) || '로그인됨';
          loadPlans().then(function () { applyHash(); });
          watchPlans();
        }
      });
    }
    whenReady();
  }

  function whenReady() {
    var auth = window.PickleAuth;
    if (!auth || !auth.required) {
      document.getElementById('app').setAttribute('aria-hidden', 'false');
      document.documentElement.classList.remove('is-locked', 'is-booting');
      loadPlans().then(function () { applyHash(); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
/* ════════════════════════════════════════════════════════════════
   숏폼레시피 스튜디오 — 위저드·산출물·레퍼런스 업그레이드
   ════════════════════════════════════════════════════════════════
   REELPD(릴피디) 벤치마크 17항목 중 자동수집(G16)만 빼고 반영합니다.
   app.js / studio3.js 는 건드리지 않고, 화면(DOM)을 덧씌웁니다.
   붙이는 곳은 js/app.js 맨 끝입니다. 다른 파일은 고치지 않습니다.
   되돌리려면 app.js 맨 끝에서 이 블록을 지우면 됩니다.

   담긴 것
   G1  업종 맞춤 예시 · 「잘 모르겠어요」 도움 카드
   G2  다중 선택 개수 표시 + 「다 골랐어요」
   G3  PD 되묻기 (CTA 단계에서 이어 묻기)
   G4  「없어요」 버튼
   G5  「잘 모르겠어요」 → 물어보기 카드
   G6  「지금까지 적은 것 보기」 접이식 요약
   G7  추천 기본값 배지 + ↺ 되돌리기
   G8  장면 9칸 표 한 화면에
   G9  캡션·썸네일 후보 3개
   G10 장비 가격 안내
   G11 색감 수치 기본값
   G12 인쇄 · PDF
   G13 「내 말투로 다듬기」·「좋은 대본으로 저장」
   G14 카드에 조회수 크게
   G15 레퍼런스 원문 링크
   G17 업종 × 형식 교차 추천
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var VER = 1;
  if ((window.__sxVer || 0) >= VER) return;
  window.__sxVer = VER;

  /* ── 공통 도우미 ─────────────────────────────────────────── */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function txt(v) { return v == null ? '' : String(v); }
  function guard(fn) { return function () { try { return fn.apply(this, arguments); } catch (e) { console.warn('[sx]', e); } }; }

  var LS_BEST = 'sx.bestScripts.v1';

  /* ── 14단계 라벨 (app.js STEPS 와 같은 순서) ───────────────── */
  var STEPS = [
    { key: 'platform', label: '플랫폼' },
    { key: 'brand', label: '업종·브랜드' },
    { key: 'topic', label: '무엇을 보여줄지' },
    { key: 'format', label: '영상 형식' },
    { key: 'length', label: '길이' },
    { key: 'audience', label: '누가 볼지' },
    { key: 'selling', label: '우리만의 강점' },
    { key: 'hook', label: '첫 3초' },
    { key: 'appearance', label: '출연' },
    { key: 'sources', label: '촬영 소스' },
    { key: 'cta', label: '마지막 행동' },
    { key: 'tone', label: '말투' },
    { key: 'reference', label: '레퍼런스' },
    { key: 'extra', label: '추가 요청' }
  ];
  var LABEL = {};
  STEPS.forEach(function (s) { LABEL[s.key] = s.label; });

  /* 없어도 되는 단계 — 「없어요」 버튼을 붙입니다 */
  var OPTIONAL = { sources: '없어요 (지금 찍을 수 있는 게 없어요)', extra: '없어요 (따로 피할 표현은 없어요)' };

  /* ══════════════════════════════════════════════════════════
     CSS
     ══════════════════════════════════════════════════════════ */
  function injectCss() {
    if ($('#sx-css')) return;
    var css = [
      '.sx-btn{display:inline-flex;align-items:center;gap:5px;border:1px solid #DED9F2;background:#fff;color:#4B3FC4;',
      'font-size:12.6px;font-weight:700;padding:6px 11px;border-radius:9px;cursor:pointer;line-height:1.4;font-family:inherit}',
      '.sx-btn:hover{background:#F5F2FF;border-color:#C3B9F0}',
      '.sx-btn--ghost{border-color:transparent;background:transparent;color:#7A75A0;font-weight:600}',
      '.sx-btn--ghost:hover{background:#F1EEFF;color:#4B3FC4}',
      '.sx-btn--soft{background:#F5F2FF;border-color:#E4DEFA}',
      '.sx-row{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin-top:10px}',
      '.sx-row--end{margin-top:12px;margin-left:auto;justify-content:flex-end}',

      /* G7 추천 배지 */
      '.sx-reco{position:absolute;top:-7px;right:9px;background:linear-gradient(135deg,#6C5CE7,#8B7BF0);color:#fff;',
      'font-size:10px;font-weight:800;letter-spacing:.02em;padding:2px 7px;border-radius:999px;box-shadow:0 2px 6px rgba(108,92,231,.28)}',
      '.choice{position:relative}',

      /* G6 지금까지 적은 것 */
      '.sx-recap{margin-top:16px;border:1px solid #E7E3F7;border-radius:13px;background:#FBFAFF;overflow:hidden}',
      '.sx-recap__hd{display:flex;align-items:center;gap:8px;padding:11px 14px;cursor:pointer;font-size:13px;font-weight:750;color:#4B4566}',
      '.sx-recap__hd .n{margin-left:auto;font-size:11.6px;font-weight:700;color:#8B85A8;background:#F0EDFC;padding:2px 8px;border-radius:999px}',
      '.sx-recap__bd{display:none;padding:0 14px 13px}',
      '.sx-recap.is-open .sx-recap__bd{display:block}',
      '.sx-recap__bd dl{margin:0;font-size:12.8px}',
      '.sx-recap__bd dt{font-weight:800;color:#6C5CE7;font-size:11.6px;letter-spacing:.02em;margin-top:9px}',
      '.sx-recap__bd dd{margin:2px 0 0;color:#3E3A55;line-height:1.6;word-break:break-word}',
      '.sx-recap__empty{font-size:12.6px;color:#9A95B0;line-height:1.7}',

      /* G2 개수 칩 */
      '.sx-picked{display:inline-flex;align-items:center;gap:5px;background:#EFFBF5;color:#1E8A5F;border:1px solid #CBEFDD;',
      'font-size:11.8px;font-weight:750;padding:3px 9px;border-radius:999px}',

      /* 도움 카드(모달) */
      '.sx-help h4{margin:16px 0 7px;font-size:13.4px;font-weight:800;color:#2C2942}',
      '.sx-help h4:first-child{margin-top:0}',
      '.sx-help ul{margin:6px 0 0;padding-left:17px;font-size:13.2px;color:#413D5C;line-height:1.7}',
      '.sx-help li{margin:4px 0}',
      '.sx-help .sx-ex{display:block;background:#F7F5FF;border-left:3px solid #8B7BF0;border-radius:0 8px 8px 0;',
      'padding:8px 11px;margin:6px 0;font-size:13px;color:#3B3654;line-height:1.62}',
      '.sx-help__note{font-size:12.2px;color:#8B85A8;line-height:1.65;margin-top:14px}',

      /* G8 9칸 표 */
      '.sx-tbl-wrap{overflow-x:auto;border:1px solid #E7E3F7;border-radius:12px;background:#fff}',
      '.sx-tbl{width:100%;border-collapse:collapse;font-size:12px;min-width:1180px}',
      '.sx-tbl th{background:#F7F5FF;color:#6B6585;font-size:11px;font-weight:800;padding:8px 7px;text-align:left;white-space:nowrap;border-bottom:1px solid #E7E3F7}',
      '.sx-tbl td{padding:8px 7px;border-bottom:1px solid #F1EEFA;vertical-align:top;color:#3B3654;line-height:1.55}',
      '.sx-tbl tr:last-child td{border-bottom:0}',
      '.sx-tbl td.n{font-weight:800;color:#6C5CE7;white-space:nowrap}',

      /* G12 인쇄 */
      '.sx-printbar{display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end;margin:0 0 12px}',

      /* G15 원문 링크 */
      '.sx-src-link{display:inline-flex;align-items:center;gap:4px;margin-top:7px;font-size:11.8px;font-weight:750;',
      'color:#6C5CE7;text-decoration:none;border-bottom:1px solid #D6CFF7;padding-bottom:1px}',
      '.sx-src-link:hover{color:#4B3FC4;border-color:#8B7BF0}',

      /* G14 조회수 */
      '.rref-card__views{font-weight:800;color:#6C5CE7}',

      /* G10 장비 안내 */
      '.sx-gear-note{margin:7px 0 0;font-size:12.2px;color:#7A75A0;line-height:1.65;background:#F9F8FE;border-radius:8px;padding:8px 11px}',

      '.sx-cross-badge{margin-left:auto;background:#EFFBF5;color:#1E8A5F;border:1px solid #CBEFDD;font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:999px;white-space:nowrap}',

      '@media print{',
      '  .sx-btn,.sx-row,.sx-printbar,.sx-recap,.sx-gear-note{display:none !important}',
      '}'
    ].join('');
    var st = el('style'); st.id = 'sx-css'; st.textContent = css;
    document.head.appendChild(st);
  }

  /* ══════════════════════════════════════════════════════════
     모달 (StudioUI 가 있으면 그걸 씁니다)
     ══════════════════════════════════════════════════════════ */
  function openPanel(title, bodyHtml, footHtml) {
    if (window.StudioUI && window.StudioUI.openModal) {
      window.StudioUI.openModal({ title: title, sub: '', body: bodyHtml, foot: footHtml || '<button class="btn btn--line" data-close="1">닫기</button>' });
      return;
    }
    var w = el('div');
    w.style.cssText = 'position:fixed;inset:0;background:rgba(24,20,45,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px';
    w.innerHTML = '<div style="background:#fff;border-radius:16px;max-width:620px;width:100%;max-height:86vh;overflow:auto;padding:20px">' +
      '<h3 style="margin:0 0 12px;font-size:16px">' + esc(title) + '</h3>' + bodyHtml +
      '<div style="margin-top:16px;text-align:right"><button class="sx-btn" data-sx-close="1">닫기</button></div></div>';
    w.addEventListener('click', function (e) {
      if (e.target === w || e.target.hasAttribute('data-sx-close')) w.remove();
    });
    document.body.appendChild(w);
  }

  function copyText(text) {
    var done = function () {
      if (window.StudioUI && window.StudioUI.toast) window.StudioUI.toast('복사했어요');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = el('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;opacity:0;left:-9999px';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      ta.remove();
    }
  }

  /* ══════════════════════════════════════════════════════════
     G6 · 지금까지 적은 것 보기
     ══════════════════════════════════════════════════════════ */
  var recapOpen = false;

  function answersNow() {
    var a = {};
    var src = window.StudioWizardAnswers || {};
    Object.keys(src).forEach(function (k) { a[k] = src[k]; });
    $$('[data-field]').forEach(function (f) {
      var k = f.getAttribute('data-field');
      if (k && LABEL[k]) a[k] = f.value;
    });
    return a;
  }

  function buildRecap() {
    var a = answersNow();
    var filled = STEPS.filter(function (s) {
      var v = txt(a[s.key]).trim();
      return !!v;
    });
    var box = el('div', 'sx-recap' + (recapOpen ? ' is-open' : ''));
    var hd = el('div', 'sx-recap__hd');
    hd.innerHTML = '<span>▾ 지금까지 적은 것 보기</span><span class="n">' + filled.length + ' / ' + STEPS.length + '</span>';
    hd.addEventListener('click', function () {
      recapOpen = !box.classList.contains('is-open');
      box.classList.toggle('is-open', recapOpen);
    });
    var bd = el('div', 'sx-recap__bd');
    if (!filled.length) {
      bd.innerHTML = '<p class="sx-recap__empty">아직 적은 게 없어요. 한 단계씩 채우면 여기에 모여요.</p>';
    } else {
      var dl = el('dl');
      dl.innerHTML = filled.map(function (s) {
        return '<dt>' + esc(LABEL[s.key] || s.key) + '</dt><dd>' + esc(txt(a[s.key])) + '</dd>';
      }).join('');
      bd.appendChild(dl);
    }
    box.appendChild(hd); box.appendChild(bd);
    return box;
  }

  /* ══════════════════════════════════════════════════════════
     G5 / G1 · 잘 모르겠어요 → 도움 카드
     ══════════════════════════════════════════════════════════ */
  var HELP = {
    brand: {
      title: '업종·브랜드를 한 줄로',
      items: [
        '지역 + 업종 + 하는 일 세 조각이면 충분해요.',
        '예: "울산 동네 수제 케이크집 · 오후의 오븐"',
        '예: "울산 남구 네일아트 · 손톱 얇아진 손님 전문"',
        '예: "울산 인테리어 · 견적 전부 공개하는 시공팀"'
      ],
      tip: '브랜드 이름이 아직 없으면 "울산 동네 꽃집"처럼 업종만 적어도 다음으로 넘어갈 수 있어요.'
    },
    topic: {
      title: '영상에서 보여줄 것',
      items: [
        '"고르는 기준" — 손님이 헷갈려 하는 걸 판단 기준으로 바꾸기',
        '"실제 사례" — 최근 상담·시공 한 건을 그대로',
        '"작업 과정" — 손이 움직이는 장면만으로도 됩니다',
        '"자주 묻는 질문" — 같은 질문을 세 번 받았다면 그게 소재예요'
      ],
      tip: '한 문장으로 안 써지면 "오늘 손님한테 3번 말한 것"을 적어 보세요. 그게 제일 잘 통해요.'
    },
    audience: {
      title: '누가 볼지',
      items: [
        '나이대 + 상황 + 지역을 붙이면 훅이 정확해져요.',
        '예: "30~40대 엄마, 아이 생일 케이크 앞에서 망설이는 사람"',
        '예: "상담을 예약할지 말지 고민하는 40대"',
        '넓은 "사장님들"보다 한 사람을 콕 집는 게 잘 통해요.'
      ],
      tip: '지난 한 달 동안 가장 많이 온 손님 한 명을 떠올려 보세요. 그 사람이 곧 타겟이에요.'
    },
    selling: {
      title: '우리만의 강점',
      items: [
        '숫자로 바꿀 수 있으면 제일 세요. "친절해요" 대신 "1호에 딸기 20개"',
        '기간도 숫자예요. "6년째 같은 자리", "당일 작업"',
        '조건도 숫자예요. "견적 전부 공개", "A/S 1년"',
        '"다른 집과 갈리는 지점" 하나면 충분해요. 여러 개면 힘이 빠져요.'
      ],
      tip: '손님이 "왜 여기서 샀어요?"라고 물었을 때 대답하는 그 한 마디가 강점이에요.'
    },
    sources: {
      title: '찍을 수 있는 것',
      items: [
        '매장 전경, 작업대, 제품 클로즈업 — 다 좋아요',
        '손 인서트(손만 나오게) 하나만 있어도 영상이 됩니다',
        '카톡·예약 화면, 계약서·서류도 좋은 소재예요',
        '지금 없다고 다 빼지 말고, 있는 것만 적어 두세요'
      ],
      tip: '오늘 안에 30초 안에 찍을 수 있는 것부터 적어 보세요.'
    },
    cta: {
      title: '마지막에 부탁할 행동',
      items: [
        '한 가지만 고르세요. 두 개면 아무것도 안 해요.',
        '예: "카톡 채널에서 \'단면\' 남기면 사진 보내 드려요"',
        '예: "프로필 링크에서 예약"',
        '예: "저장해 두면 다음에 꺼내 보기 좋아요"'
      ],
      tip: '"팔로우하세요"만 하지 말고, 팔로우하면 뭘 더 받는지 한 마디 붙이면 훨씬 잘 통해요.'
    },
    extra: {
      title: '피해야 할 표현·장면',
      items: [
        '효과 단정은 피하세요. "완치", "무조건", "제일 맛있다"',
        '가격 비교도 피하세요. "프랜차이즈보다 낫다"',
        '손님 얼굴·이름은 화면에 안 나오게',
        '얼굴 안 나오게, 자막 짧게 — 이런 요청도 여기 적어요'
      ],
      tip: '없으면 「없어요」를 누르고 넘어가세요. 비워 두어도 됩니다.'
    }
  };

  function promptForStep(key) {
    var a = answersNow();
    var brand = txt(a.brand).trim() || '(업종·브랜드)';
    var map = {
      brand: '우리 가게를 한 줄로 소개하는 문장 5개를 만들어 줘. 지역·업종·하는 일이 들어가게. 업종: ' + brand,
      topic: '숏폼 릴스 소재로 쓸 만한 주제 5개를 골라 줘. 업종: ' + brand + '. 각 주제는 "고르는 기준", "실제 사례", "작업 과정", "자주 묻는 질문" 중 하나로.',
      audience: '이 업종에서 실제로 많이 오는 손님 유형 5가지를 나이·상황·지역까지 붙여 줘. 업종: ' + brand,
      selling: '이 업종에서 손님이 다른 집 대신 여기를 고르는 이유를 숫자·조건으로 표현해 줘. 5개. 업종: ' + brand,
      sources: '이 업종에서 스마트폰만으로 30분 안에 찍을 수 있는 장면 8개를 알려 줘. 업종: ' + brand,
      cta: '이 업종 숏폼 영상 마지막 3초에 넣을 행동 유도 문장 5개. 이득형으로, 한 가지 행동만. 업종: ' + brand,
      extra: '이 업종 숏폼에서 쓰면 안 되는 표현·장면을 알려 줘. 광고 규정 위험도 포함. 업종: ' + brand
    };
    return map[key] || ('업종: ' + brand + ' — 이 단계 답을 채우도록 예시 5개를 만들어 줘.');
  }

  function openHelp(key) {
    var h = HELP[key];
    var body = '<div class="sx-help">';
    if (h) {
      body += '<h4>' + esc(h.title) + ' — 이렇게 적으면 돼요</h4><ul>' +
        h.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<p class="sx-help__note">' + esc(h.tip) + '</p>';
    }
    body += '<h4>AI에게 물어보기</h4>' +
      '<p class="sx-help__note" style="margin-top:0">아래 문장을 복사해서 챗GPT에 붙여 넣고, 받은 답을 아래 칸에 붙여 넣으면 그대로 채워집니다.</p>' +
      '<span class="sx-ex" id="sx-prompt">' + esc(promptForStep(key)) + '</span>' +
      '<div class="sx-row"><button class="sx-btn" data-sx-copy="sx-prompt">문장 복사</button></div>' +
      '<h4>받은 답 붙여 넣기</h4>' +
      '<textarea class="textarea" id="sx-help-answer" placeholder="챗GPT가 준 답을 여기에 붙여 넣으세요" style="min-height:110px;width:100%"></textarea>' +
      '<div class="sx-row sx-row--end"><button class="sx-btn sx-btn--soft" data-sx-apply="' + esc(key) + '">이 답으로 채우기</button></div>' +
      '</div>';
    openPanel('「' + (LABEL[key] || key) + '」 채우기 도움', body);
  }

  /* 받은 답을 입력칸에 넣기 */
  document.addEventListener('click', guard(function (e) {
    var b = e.target.closest('[data-sx-apply]');
    if (!b) return;
    var key = b.getAttribute('data-sx-apply');
    var ta = document.getElementById('sx-help-answer');
    var val = ta ? ta.value.trim() : '';
    if (!val) {
      if (window.StudioUI && window.StudioUI.toast) window.StudioUI.toast('붙여 넣은 답이 없어요', { warn: true });
      return;
    }
    var f = $('[data-field="' + key + '"]');
    if (f) {
      f.value = val;
      if (window.StudioWizardAnswers) window.StudioWizardAnswers[key] = val;
      f.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (window.StudioUI && window.StudioUI.closeModal) window.StudioUI.closeModal();
    else { var w = ta.closest('div[style*="fixed"]'); if (w) w.remove(); }
    if (window.StudioUI && window.StudioUI.toast) window.StudioUI.toast('입력칸에 넣었어요 · 고쳐도 됩니다');
  }), true);

  /* ══════════════════════════════════════════════════════════
     G4 · 없어요
     ══════════════════════════════════════════════════════════ */
  function fillNone(key, value) {
    var f = $('[data-field="' + key + '"]');
    if (!f) return;
    f.value = value;
    if (window.StudioWizardAnswers) window.StudioWizardAnswers[key] = value;
    f.dispatchEvent(new Event('input', { bubbles: true }));
    if (window.StudioUI && window.StudioUI.toast) window.StudioUI.toast('「없어요」로 채웠어요 · 다음을 눌러 주세요');
  }

  /* ══════════════════════════════════════════════════════════
     위저드 화면 강화
     ══════════════════════════════════════════════════════════ */
  var enhanceWizard = guard(function () {
    var wizard = $('.wizard');
    if (!wizard) return;
    if (wizard.querySelector('[data-lp-field],[data-lp-menu-name],[data-lp-menu-price]') || /^#landing/.test(location.hash || '')) return;
    if (wizard.getAttribute('data-sx') === '1') { refreshRecap(wizard); return; }
    wizard.setAttribute('data-sx', '1');

    var qcard = $('.qcard', wizard);
    var body = $('.qcard__body', wizard);
    var foot = $('.wizard__foot', wizard);
    if (!body || !foot) return;

    /* 현재 단계 키 알아내기 — 입력칸의 data-field 로 판별 */
    var fields = $$('[data-field]', body);
    var key = '';
    fields.some(function (f) {
      var k = f.getAttribute('data-field');
      if (k && k !== '__title' && LABEL[k]) { key = k; return true; }
      return false;
    });
    if (!key) {
      var counter = $('.wizard__counter', wizard);
      var n = counter ? parseInt(txt(counter.textContent), 10) : 0;
      if (n > 0 && STEPS[n - 1]) key = STEPS[n - 1].key;
    }

    /* G7 · 추천 기본값 배지 */
    try {
      var on = $('.choice.is-on', body);
      var anyChoice = $('.choice', body);
      if (on && anyChoice) {
        var isDef = true;
        var a = answersNow();
        /* 답을 아직 안 골랐거나 추천값 그대로면 배지 */
        if (!a[key]) isDef = true;
        if (isDef && !on.querySelector('.sx-reco')) {
          var badge = el('span', 'sx-reco', '추천');
          on.appendChild(badge);
        }
      }
    } catch (e) {}

    /* G5 · 잘 모르겠어요 / G4 · 없어요 */
    var row = el('div', 'sx-row');
    if (HELP[key]) {
      var b1 = el('button', 'sx-btn sx-btn--ghost', '잘 모르겠어요 → 예시 보기');
      b1.type = 'button';
      b1.addEventListener('click', function () { openHelp(key); });
      row.appendChild(b1);
    }
    if (OPTIONAL[key]) {
      var b2 = el('button', 'sx-btn sx-btn--ghost', '없어요');
      b2.type = 'button';
      b2.addEventListener('click', function () { fillNone(key, OPTIONAL[key]); });
      row.appendChild(b2);
    }
    if (row.children.length) body.appendChild(row);

    /* G2 · 다중 선택 개수 + 다 골랐어요 */
    var MULTI = { sources: 1, audience: 1, selling: 1, topic: 1 };
    var picks = $$('.choice--pick', body);
    if (picks.length && MULTI[key]) {
      var info = el('div', 'sx-row');
      var chip = el('span', 'sx-picked');
      var done = el('button', 'sx-btn', '다 골랐어요');
      done.type = 'button';
      done.addEventListener('click', function () {
        var f = $('[data-field="' + key + '"]');
        if (f) { f.focus(); try { f.setSelectionRange(f.value.length, f.value.length); } catch (e) {} }
        if (window.StudioUI && window.StudioUI.toast) window.StudioUI.toast('적은 내용은 아래 칸에서 고칠 수 있어요');
      });
      info.appendChild(chip); info.appendChild(done);
      body.appendChild(info);
      var sync = function () {
        var f = $('[data-field="' + key + '"]');
        var v = f ? f.value : '';
        var n = picks.filter(function (p) { return v.indexOf(p.getAttribute('data-suggest')) >= 0; }).length;
        chip.textContent = n ? n + '개 골랐어요' : '눌러서 고르면 아래 칸에 쌓여요';
      };
      sync();
      body.addEventListener('input', sync);
      body.addEventListener('click', function () { setTimeout(sync, 30); });
    }

    /* G3 · PD 되묻기 (CTA 단계) */
    if (key === 'cta') {
      var qt = el('div', 'sx-row');
      qt.innerHTML = '<span style="font-size:12.4px;color:#7A75A0;font-weight:700">본 사람이 어디로 오면 좋겠어요?</span>';
      ['네이버 예약', '카톡 채널', '전화', '가게로 방문', 'DM', '스마트스토어'].forEach(function (v) {
        var b = el('button', 'sx-btn sx-btn--soft', v);
        b.type = 'button';
        b.addEventListener('click', function () {
          var f = $('[data-field="cta"]');
          if (!f) return;
          var cur = f.value.trim();
          f.value = cur ? (cur.indexOf(v) >= 0 ? cur : cur + ' → ' + v) : v;
          if (window.StudioWizardAnswers) window.StudioWizardAnswers.cta = f.value;
          f.dispatchEvent(new Event('input', { bubbles: true }));
        });
        qt.appendChild(b);
      });
      body.appendChild(qt);
    }

    /* G7 · 되돌리기 버튼 (foot) */
    var hasChoice = $$('.choice', body).length > 0;
    if (hasChoice) {
      var back = el('button', 'sx-btn sx-btn--ghost', '↺ 처음 추천값으로');
      back.type = 'button';
      back.setAttribute('data-sx', 'revert');
      back.addEventListener('click', function () {
        var DEFAULTS = { platform: '인스타그램 릴스', format: '알려 주기', length: '30초', hook: 'AI 추천', appearance: '출연자 0 — 손·제품 인서트 100', tone: '가벼운 존댓말' };
        var def = DEFAULTS[key] || '';
        if (window.StudioWizardAnswers) {
          if (def) window.StudioWizardAnswers[key] = def;
          else delete window.StudioWizardAnswers[key];
        }
        var target = def ? $$('.choice', body).filter(function (c) { return c.getAttribute('data-choose') === def; })[0] : null;
        if (target) target.click();
        else {
          var f = $('[data-field="' + key + '"]', body);
          if (f && def) { f.value = def; f.dispatchEvent(new Event('input', { bubbles: true })); }
        }
        if (window.StudioUI && window.StudioUI.toast) window.StudioUI.toast('추천값으로 되돌렸어요');
      });
      foot.insertBefore(back, foot.firstChild);
    }

    /* G6 · 지금까지 적은 것 보기 */
    var recap = buildRecap();
    wizard.insertBefore(recap, foot);
  });

  function refreshRecap(wizard) {
    var old = $('.sx-recap', wizard);
    if (!old) return;
    var was = old.classList.contains('is-open');
    recapOpen = was;
    var fresh = buildRecap();
    old.parentNode.replaceChild(fresh, old);
  }

  /* ══════════════════════════════════════════════════════════
     상세 화면 — item 확보
     ══════════════════════════════════════════════════════════ */
  var lastItem = null;

  function captureItem() {
    var S3 = window.Studio3;
    if (!S3 || S3.__sxWrapped) return;
    S3.__sxWrapped = true;
    ['progressHtml', 'specTab', 'scriptTable', 'hookPanel'].forEach(function (fn) {
      var orig = S3[fn];
      if (typeof orig !== 'function') return;
      S3[fn] = function (item) {
        try { if (item && item.plan) lastItem = item; } catch (e) {}
        return orig.apply(this, arguments);
      };
    });
  }

  /* ══════════════════════════════════════════════════════════
     G8 · 장면 9칸 표
     ══════════════════════════════════════════════════════════ */
  var shotTableOpen = false;

  var enhanceShootTab = guard(function () {
    var main = $('#main');
    if (!main) return;
    var tabOn = $('.tab.is-on');
    if (!tabOn || tabOn.getAttribute('data-tab') !== 'shoot') return;
    if ($('#sx-shot9')) return;
    if (!lastItem || !lastItem.plan) return;

    var shots = lastItem.plan.shots;
    if (!Array.isArray(shots) || !shots.length) return;

    var anchor = null;
    $$('.section', main).some(function (sec) {
      if (/장면별/.test(sec.textContent)) { anchor = sec; return true; }
      return false;
    });
    if (!anchor) return;

    var COLS = [
      ['no', '#'], ['time', '시간'],
      ['shoot.screen', '화면'], ['shoot.how', '찍는 법'], ['shoot.phone', '폰'], ['shoot.direction', '디렉팅'],
      ['edit.device', '장치'], ['edit.cut', '컷'], ['edit.caption', '자막'],
      ['edit.effect', '효과'], ['edit.transition', '전환']
    ];
    function pick(obj, path) {
      var parts = path.split('.');
      var v = obj;
      for (var i = 0; i < parts.length; i++) {
        if (v == null) return '';
        v = v[parts[i]];
      }
      return txt(v);
    }

    var wrap = el('section', 'section');
    wrap.id = 'sx-shot9';
    wrap.innerHTML =
      '<div class="section__head"><h3>장면별 촬영·편집 표</h3>' +
      '<button class="sx-btn" data-sx-shot-toggle="1">' + (shotTableOpen ? '접기' : '펼치기') + '</button></div>' +
      '<div id="sx-shot9-body" style="display:' + (shotTableOpen ? 'block' : 'none') + '">' +
        '<div class="sx-tbl-wrap"><table class="sx-tbl"><thead><tr>' +
          COLS.map(function (c) { return '<th>' + esc(c[1]) + '</th>'; }).join('') +
        '</tr></thead><tbody>' +
          shots.map(function (s, i) {
            s = (typeof s === 'string') ? { shoot: { screen: s } } : (s || {});
            var row = {
              no: txt(s.no) || String(i + 1),
              time: txt(s.time),
              shoot: typeof s.shoot === 'string' ? { screen: s.shoot } : (s.shoot || {}),
              edit: typeof s.edit === 'string' ? { device: s.edit } : (s.edit || {})
            };
            return '<tr>' + COLS.map(function (c) {
              var v = pick(row, c[0]);
              var cls = (c[0] === 'no') ? ' class="n"' : (c[0] === 'time' ? ' style="white-space:nowrap;color:#7A75A0"' : '');
              return '<td' + cls + '>' + (v ? esc(v) : '—') + '</td>';
            }).join('') + '</tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<p class="sx-gear-note">표를 옆으로 넘기면 모든 칸이 보여요. 인쇄하면 종이에 그대로 나옵니다.</p>' +
      '</div>';
    anchor.parentNode.insertBefore(wrap, anchor.nextSibling);

    var tgl = $('[data-sx-shot-toggle]', wrap);
    tgl.addEventListener('click', function () {
      shotTableOpen = !shotTableOpen;
      $('#sx-shot9-body').style.display = shotTableOpen ? 'block' : 'none';
      tgl.textContent = shotTableOpen ? '접기' : '펼치기';
    });
  });

  /* ══════════════════════════════════════════════════════════
     G10 · 장비 가격 안내 / G11 · 색감 수치 / G12 · 인쇄
     ══════════════════════════════════════════════════════════ */
  var enhancePrep = guard(function () {
    var main = $('#main');
    if (!main) return;
    if ($('#sx-gear-note')) return;
    var hit = null;
    $$('.kv__row, .kv-row, tr, .row', main).some(function (r) {
      if (/장비/.test(r.textContent) && r.textContent.length < 400) { hit = r; return true; }
      return false;
    });
    if (!hit) {
      $$('li, p', main).some(function (r) {
        if (/^장비/.test(txt(r.textContent).trim())) { hit = r; return true; }
        return false;
      });
    }
    if (!hit) return;
    var note = el('p', 'sx-gear-note');
    note.id = 'sx-gear-note';
    note.innerHTML = '가격 기준 — 삼각대(위에서 내려다보는 압 포함) <b>1만원대</b>면 충분해요. ' +
      '마이크는 <b>필수</b>예요. 냉장고·에어컨 소리와 가게 음악을 끄고 20cm 안에서 녹음하세요. ' +
      '조명은 사지 말고 자연광 + 가게 형광등으로 먼저 해 보세요.';
    hit.parentNode.insertBefore(note, hit.nextSibling);
  });

  var enhanceColor = guard(function () {
    var main = $('#main');
    if (!main) return;
    $$('.spec__row', main).forEach(function (row) {
      if (row.getAttribute('data-sx') === '1') return;
      var k = $('.spec__k', row);
      if (!k || !/색감/.test(k.textContent)) return;
      var v = $('.spec__v', row);
      if (!v) return;
      row.setAttribute('data-sx', '1');
      if (/밝기|색온도/.test(v.textContent)) return;
      var add = el('div');
      add.style.cssText = 'margin-top:5px;font-size:12px;color:#7A75A0';
      add.innerHTML = '편집자에게 숫자로 주면 바로 넣어요 — 기본값 <b>밝기 +5 · 대비 +8 · 채도 +10 · 색온도 +5</b>';
      v.appendChild(add);
    });
  });

  var enhancePrint = guard(function () {
    var main = $('#main');
    if (!main) return;
    var tabOn = $('.tab.is-on');
    if (!tabOn) return;
    var t = tabOn.getAttribute('data-tab');
    if (t !== 'spec' && t !== 'shoot') return;
    if ($('#sx-printbar')) return;
    var host = $('.spec-tab', main) || $('.section', main);
    if (!host) return;
    var bar = el('div', 'sx-printbar');
    bar.id = 'sx-printbar';
    bar.innerHTML = '<button class="sx-btn" data-sx-print="1">🖨 인쇄 · PDF</button>';
    if (t === 'shoot') {
      var b2 = el('button', 'sx-btn sx-btn--soft', '📄 외주서로 보기');
      b2.addEventListener('click', function () {
        var tabs = $$('.tab');
        var spec = tabs.filter(function (x) { return x.getAttribute('data-tab') === 'spec'; })[0];
        if (spec) spec.click();
      });
      bar.appendChild(b2);
    }
    host.parentNode.insertBefore(bar, host);
    $('[data-sx-print]', bar).addEventListener('click', function () { window.print(); });
  });

  /* ══════════════════════════════════════════════════════════
     G13 · 내 말투로 다듬기 / 좋은 대본으로 저장
     ══════════════════════════════════════════════════════════ */
  function scriptTextOf(item) {
    if (!item || !item.plan) return '';
    var p = item.plan;
    if (window.Studio3 && window.Studio3.scriptRows) {
      var rows = window.Studio3.scriptRows(item);
      if (rows.length) {
        return rows.map(function (r, i) { return (i + 1) + ') ' + txt(r.line); }).join('\n');
      }
    }
    if (typeof p.script === 'string') return p.script;
    if (Array.isArray(p.script)) return p.script.map(function (r, i) { return (i + 1) + ') ' + txt(r.line || r.text || r); }).join('\n');
    return '';
  }

  var enhanceScript = guard(function () {
    var main = $('#main');
    if (!main) return;
    var tabOn = $('.tab.is-on');
    if (!tabOn || tabOn.getAttribute('data-tab') !== 'plan') return;
    if ($('#sx-script-tools')) return;
    var script = scriptTextOf(lastItem);
    if (!script) return;

    var anchor = null;
    $$('.section', main).some(function (sec) {
      if (/대본/.test(sec.textContent) && sec.querySelector('table, .script, pre')) { anchor = sec; return true; }
      return false;
    });
    if (!anchor) return;

    var box = el('div', 'sx-row');
    box.id = 'sx-script-tools';

    var tone = el('button', 'sx-btn', '✍️ 내 말투로 다듬기');
    tone.addEventListener('click', function () {
      var t = '아래 대본을 내 말투로 다시 써 줘. 뜻과 순서는 그대로 두고 문장만 바꿔 줘. ' +
        '말투: ' + (txt((answersNow().tone) || '') || '가벼운 존댓말') + '. 한 줄 10자 안팎으로 짧게.\n\n' + script;
      openPanel('내 말투로 다듬기', '<div class="sx-help"><p class="sx-help__note" style="margin-top:0">' +
        '아래 문장을 복사해서 챗GPT에 붙여 넣고, 받은 대본을 대본 칸에 옮겨 적어 주세요.</p>' +
        '<span class="sx-ex" id="sx-tone-prompt">' + esc(t) + '</span>' +
        '<div class="sx-row"><button class="sx-btn" data-sx-copy="sx-tone-prompt">문장 복사</button></div></div>');
    });
    box.appendChild(tone);

    var save = el('button', 'sx-btn sx-btn--soft', '⭐ 좋은 대본으로 저장');
    save.addEventListener('click', function () {
      var list = [];
      try { list = JSON.parse(localStorage.getItem(LS_BEST) || '[]'); } catch (e) { list = []; }
      list.unshift({
        at: new Date().toISOString(),
        title: txt((lastItem && lastItem.title) || '제목 없음'),
        script: script
      });
      list = list.slice(0, 30);
      try {
        localStorage.setItem(LS_BEST, JSON.stringify(list));
        if (window.StudioUI && window.StudioUI.toast) window.StudioUI.toast('좋은 대본으로 저장했어요 (' + list.length + '개)');
      } catch (e) {
        if (window.StudioUI && window.StudioUI.toast) window.StudioUI.toast('저장 공간이 부족해요', { warn: true });
      }
    });
    box.appendChild(save);

    var see = el('button', 'sx-btn sx-btn--ghost', '저장한 대본 보기');
    see.addEventListener('click', function () {
      var list = [];
      try { list = JSON.parse(localStorage.getItem(LS_BEST) || '[]'); } catch (e) {}
      if (!list.length) { openPanel('좋은 대본', '<p class="sx-help__note" style="margin-top:0">아직 저장한 대본이 없어요. 대본 화면에서 「좋은 대본으로 저장」을 눌러 보세요.</p>'); return; }
      openPanel('좋은 대본 ' + list.length + '개',
        '<div class="sx-help">' + list.map(function (x, i) {
          return '<h4>' + (i + 1) + '. ' + esc(x.title) + '</h4>' +
            '<span class="sx-ex">' + esc(x.script).replace(/\n/g, '<br>') + '</span>' +
            '<div class="sx-row"><button class="sx-btn" data-sx-copy-script="' + i + '">이 대본 복사</button></div>';
        }).join('') + '</div>');
      $$('[data-sx-copy-script]').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = parseInt(b.getAttribute('data-sx-copy-script'), 10);
          copyText(list[i].script);
        });
      });
    });
    box.appendChild(see);

    anchor.appendChild(box);
  });

  /* ══════════════════════════════════════════════════════════
     G9 · 캡션·썸네일 후보 3개
     ══════════════════════════════════════════════════════════ */
  var enhanceCaption = guard(function () {
    var main = $('#main');
    if (!main) return;
    if ($('#sx-cap-tool')) return;
    var tabOn = $('.tab.is-on');
    if (!tabOn || tabOn.getAttribute('data-tab') !== 'plan') return;
    if (!lastItem || !lastItem.plan) return;

    var anchor = null;
    $$('.section', main).some(function (sec) {
      if (/썸네일|커버/.test(sec.textContent)) { anchor = sec; return true; }
      return false;
    });
    if (!anchor) return;

    var box = el('div', 'sx-row');
    box.id = 'sx-cap-tool';
    var b = el('button', 'sx-btn', '✨ 캡션 후보 3개 뽑기');
    b.addEventListener('click', function () {
      var p = lastItem.plan || {};
      var br = lastItem.brief || {};
      var covers = [];
      try {
        if (window.Studio3 && window.Studio3.coverTitles) covers = window.Studio3.coverTitles(lastItem) || [];
      } catch (e) {}
      var main1 = txt((p.thumbnail_guide && p.thumbnail_guide.text) || '').replace(/\n/g, ' / ');
      var core = txt((p.summary && p.summary.core_message) || p.one_liner || '');
      var firstLine = txt((p.summary && p.summary.hook3s && p.summary.hook3s.line) || (p.hook3s && p.hook3s.line) || '');
      var cta = txt((p.summary && p.summary.cta) || '');
      var baseCaption = txt(p.caption || '').trim();
      var cands = [
        baseCaption,
        [firstLine, core].filter(Boolean).join('\n'),
        [covers[0] || main1 || core || firstLine, cta].filter(Boolean).join('\n'),
        [covers[1] || covers[0] || core, firstLine].filter(Boolean).join('\n')
      ].filter(function (x, i, arr) { return x.trim() && arr.indexOf(x) === i; }).slice(0, 3);

      var prompt = '아래 영상의 자막(캡션) 후보를 3개 만들어 줘. 규칙: 한 줄 10자 안팎, 구어체, 마침표 없이, 숫자나 조건이 있으면 살리기.\n\n' +
        '- 업종: ' + txt(br.brand || answersNow().brand || '') + '\n' +
        '- 주제: ' + txt(br.topic || answersNow().topic || '') + '\n' +
        '- 첫 3초 문장: ' + txt((p.hook3s && p.hook3s.line) || '') + '\n' +
        '- 커버 제목: ' + covers.join(' / ');

      openPanel('캡션 후보 3개',
        '<div class="sx-help">' +
        '<h4>지금 기획안에서 뽑은 초안</h4>' +
        cands.map(function (c) { return '<span class="sx-ex">' + esc(c) + '</span>'; }).join('') +
        '<p class="sx-help__note">위 3개는 기획안에 있는 문장을 그대로 살려 만든 초안이에요. 더 다듬으려면 아래 문장을 챗GPT에 붙여 넣으세요.</p>' +
        '<h4>AI에게 더 뽑기</h4>' +
        '<span class="sx-ex" id="sx-cap-prompt">' + esc(prompt) + '</span>' +
        '<div class="sx-row"><button class="sx-btn" data-sx-copy="sx-cap-prompt">문장 복사</button></div>' +
        '</div>');
    });
    box.appendChild(b);
    anchor.appendChild(box);
  });

  /* ══════════════════════════════════════════════════════════
     G15 / G14 · 레퍼런스 카드 — 원문 링크 + 조회수
     ══════════════════════════════════════════════════════════ */
  function linkStore() {
    try { return JSON.parse(localStorage.getItem('sx.refLinks.v1') || '{}'); } catch (e) { return {}; }
  }
  function saveLink(id, url) {
    var m = linkStore();
    m[id] = url;
    try { localStorage.setItem('sx.refLinks.v1', JSON.stringify(m)); } catch (e) {}
  }
  function linkOf(ref) {
    var m = linkStore();
    return (m[ref.id] || '').trim() || txt(ref.link || ref.url).trim();
  }

  /* 레퍼런스 원문 주소 — 카드·모달이 같은 저장소를 씁니다 (reel-analyze.js 에서도 사용) */
  window.StudioRefLinks = {
    get: function (ref) { return ref ? linkOf(ref) : ''; },
    set: function (id, url) { if (id) saveLink(id, url); }
  };

  /* 카드(레퍼런스 · 추천 후보)에 원문 링크를 달았을 때 그 카드만 바로 갱신 */
  function attachCardLink(id, url) {
    if (!id || !url) return;
    $$('.rref-card[data-rref-open="' + id + '"]').forEach(function (card) {
      var body = card.querySelector('.rref-body') || card;
      if (body.querySelector('.sx-src-link')) return;
      var a = el('a', 'sx-src-link', '▶ 원문 보기');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.addEventListener('click', function (e) { e.stopPropagation(); });
      body.appendChild(a);
    });
    $$('.reco-card').forEach(function (card) {
      if (!card.querySelector('[data-reco-open="' + id + '"]')) return;
      var acts = card.querySelector('.reco-card__acts');
      if (!acts || acts.querySelector('.sx-src-link')) return;
      var a = el('a', 'sx-src-link', '▶ 원문 보기');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      acts.appendChild(a);
    });
  }

  /* 상세 모달에서 원문 주소를 넣으면 저장하고, 보고 있던 모달을 다시 그립니다 */
  document.addEventListener('click', guard(function (e) {
    var b = e.target.closest && e.target.closest('[data-ref-link-add]');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    var id = b.getAttribute('data-ref-link-add');
    var ctx = b.getAttribute('data-ref-link-ctx') || '';
    var refs = (window.REEL_REFS && window.REEL_REFS.refs) || [];
    var ref = null;
    refs.some(function (r) { if (r.id === id) { ref = r; return true; } return false; });
    var u = window.prompt('이 레퍼런스의 릴스 원문 주소(https://www.instagram.com/reel/…)를 붙여 넣어 주세요');
    if (!u) return;
    u = u.trim();
    if (!/^https?:\/\//i.test(u)) { toast('http로 시작하는 주소를 넣어 주세요', { warn: true }); return; }
    saveLink(id, u);
    attachCardLink(id, u);
    toast('원문 링크를 저장했어요 (이 브라우저에만)', { ms: 2200 });
    if (ctx === 'rref' && window.ReelLibrary && window.ReelLibrary.open) window.ReelLibrary.open(id);
    else if (ref) openRefPreview(ref);
  }));

  var enhanceRefCards = guard(function () {
    var REFS = (window.REEL_REFS && window.REEL_REFS.refs) || [];
    if (!REFS.length) return;

    function findById(id) {
      var hit = null;
      REFS.some(function (r) { if (r.id === id) { hit = r; return true; } return false; });
      return hit;
    }

    /* 레퍼런스 라이브러리 카드 */
    $$('.rref-card').forEach(function (card) {
      if (card.getAttribute('data-sx') === '1') return;
      var hit = findById(card.getAttribute('data-rref-open') || '');
      if (!hit) return;
      card.setAttribute('data-sx', '1');

      if (hit.views) {
        var v = card.querySelector('.rref-views');
        if (v) { v.classList.add('rref-card__views'); v.textContent = '조회 ' + hit.views; }
      }

      var body = card.querySelector('.rref-body') || card;
      var link = linkOf(hit);
      /* 원문 주소가 있는 카드만 링크를 답니다. 없는 카드는 상세 모달에서 추가합니다. */
      if (link && !body.querySelector('.sx-src-link')) {
        var a = el('a', 'sx-src-link', '▶ 원문 보기');
        a.href = link; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.addEventListener('click', function (e) { e.stopPropagation(); });
        body.appendChild(a);
      }
    });

    /* 추천 카드 */
    $$('.reco-card').forEach(function (card) {
      if (card.getAttribute('data-sx') === '1') return;
      var b = card.querySelector('[data-reco-open]');
      if (!b) return;
      var hit = findById(b.getAttribute('data-reco-open'));
      if (!hit) return;
      card.setAttribute('data-sx', '1');

      var meta = card.querySelector('.reco-card__meta');
      if (hit.views && meta && !/조회/.test(txt(meta.textContent))) {
        meta.textContent = txt(meta.textContent) + ' · 조회 ' + hit.views;
      }
      var acts = card.querySelector('.reco-card__acts');
      if (!acts) return;
      var link = linkOf(hit);
      if (link && !acts.querySelector('.sx-src-link')) {
        var a = el('a', 'sx-src-link', '▶ 원문 보기');
        a.href = link; a.target = '_blank'; a.rel = 'noopener noreferrer';
        acts.appendChild(a);
      }
    });
  });

  /* ══════════════════════════════════════════════════════════
     G17 · 업종 × 형식 교차 추천
     ref-reco 의 내부 recommend 는 클로저라 바깥에서 못 바꿉니다.
     그래서 화면에 그려진 뒤 카드 순서를 다시 잡습니다.
     ══════════════════════════════════════════════════════════ */
  var crossReorder = guard(function () {
    $$('.reco').forEach(function (sec) {
      if (sec.getAttribute('data-sx-cross') === '1') return;
      var grid = sec.querySelector('.reco-grid');
      if (!grid) return;
      var sel = {};
      $$('select[data-reco-pref]', sec).forEach(function (s) {
        sel[s.getAttribute('data-reco-pref')] = (s.value || '').trim();
      });
      var cat = sel.category || '';
      var fmt = sel.format || '';
      if (!cat || !fmt) return;
      var cards = $$('.reco-card', grid);
      if (cards.length < 2) return;

      var hit = [];
      var rest = [];
      cards.forEach(function (c) {
        var meta = txt((c.querySelector('.reco-card__meta') || {}).textContent);
        var isCat = meta.indexOf(cat) >= 0;
        var isFmt = meta.indexOf(fmt) >= 0;
        if (isCat && isFmt) {
          if (!c.querySelector('.sx-cross-badge')) {
            var b = el('span', 'sx-cross-badge', '업종·형식 둘 다 맞음');
            var top = c.querySelector('.reco-card__top');
            if (top) top.appendChild(b);
          }
          hit.push(c);
        } else rest.push(c);
      });
      if (!hit.length) return;
      sec.setAttribute('data-sx-cross', '1');
      hit.concat(rest).forEach(function (c) { grid.appendChild(c); });
    });
  });

  /* ══════════════════════════════════════════════════════════
     전역 클릭 처리 (복사 등)
     ══════════════════════════════════════════════════════════ */
  document.addEventListener('click', guard(function (e) {
    var c = e.target.closest('[data-sx-copy]');
    if (c) {
      var id = c.getAttribute('data-sx-copy');
      var src = document.getElementById(id);
      if (src) copyText(src.textContent);
      return;
    }
  }), true);

  /* ══════════════════════════════════════════════════════════
     DOM 감시 — 화면이 그려질 때마다 필요한 것만 붙입니다
     ══════════════════════════════════════════════════════════ */
  var pending = null;

  function apply() {
    captureItem();
    var main = $('#main');
    if (!main) return;

    if ($('.wizard')) {
      enhanceWizard();
      return;
    }

    /* 상세 화면 계열 */
    enhanceShootTab();
    enhancePrep();
    enhanceColor();
    enhancePrint();
    enhanceScript();
    enhanceCaption();
    enhanceRefCards();
    crossReorder();
  }

  function schedule() {
    if (pending) return;
    pending = setTimeout(function () {
      pending = null;
      try { apply(); } catch (e) { console.warn('[sx]', e); }
    }, 90);
  }

  function boot() {
    injectCss();
    captureItem();

    var main = $('#main');
    if (main) {
      new MutationObserver(schedule).observe(main, { childList: true, subtree: true });
    }
    schedule();

    /* 탭·해시 이동은 클릭 뒤에 그려지므로 한 박자 더 */
    main && main.addEventListener('click', function () { setTimeout(schedule, 120); });
    window.addEventListener('hashchange', function () { setTimeout(schedule, 160); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
