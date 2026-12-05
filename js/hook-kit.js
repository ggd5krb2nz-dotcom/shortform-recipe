/* ─────────────────────────────────────────────────────────────
   숏폼레시피 스튜디오 — 후킹 구조 · 생산 체크 패널
   ─────────────────────────────────────────────────────────────
   · fiveStepPanel(item) : 초반 15초 5단계 구조를 기획안 대본과 겹쳐 보여 줍니다
   · oneCutPanel(item)   : '1초 컷' 자가 진단 5 — 대본을 스캔해 자동으로 먼저 짚어 줍니다
   · prodTipsHtml(item)  : 촬영 · 캡컷 편집 · 올리기 실전 팁 + 올리기 전 1분 확인표 10
   ───────────────────────────────────────────────────────────── */
window.HookKit = (function () {
  'use strict';

  var DATA = window.HOOKS330 || { fiveStep: [], oneCut: [], prod: {}, laws: [] };

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function S(v) { return v == null ? '' : String(v); }
  function A(v) { return Array.isArray(v) ? v : (v == null || v === '' ? [] : [v]); }
  function O(v) { return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {}; }
  function nl2br(v) { return esc(v).replace(/\n/g, '<br>'); }

  /* ── 기획안에서 대본 줄 뽑기 (studio3 와 같은 규칙) ─────────── */
  function planOf(item) { return O((item || {}).plan); }
  function scriptRows(item) {
    var p = planOf(item);
    var raw = p.script;
    var rows = [];
    if (typeof raw === 'string') {
      raw.split(/\n+/).forEach(function (l) {
        var line = l.replace(/^\s*\d+\s*[.)]\s*/, '').replace(/^\s*\[[^\]]*\]\s*/, '').trim();
        if (line) rows.push({ time: '', section: '', line: line });
      });
    } else {
      A(raw).forEach(function (x, i) {
        x = (typeof x === 'string') ? { line: x } : O(x);
        var line = S(x.line || x.text || x.dialogue).trim();
        if (line) rows.push({ no: S(x.no) || String(i + 1), time: S(x.time), section: S(x.section), line: line });
      });
    }
    return rows;
  }
  function rangeOf(v) {
    var m = S(v).match(/(\d+(?:\.\d+)?)\s*[~\-–]\s*(\d+(?:\.\d+)?)/);
    return m ? { start: parseFloat(m[1]), end: parseFloat(m[2]) } : null;
  }
  function secOf(rows) {
    /* 대본 전체 길이 — 시간 표기가 있으면 시간표시, 없으면 글자 수(초당 6.5자) */
    var last = rows.length ? rangeOf(rows[rows.length - 1].time) : null;
    if (last && last.end > 0) return last.end;
    var chars = 0;
    rows.forEach(function (r) { chars += S(r.line).replace(/\s/g, '').length; });
    return Math.max(rows.length ? 3 : 0, Math.round((chars / 6.5) * 10) / 10);
  }

  /* ── 초반 15초 5단계 구조 ────────────────────────────────── */
  var ZONES = [
    { i: 0, key: 'grab', t: '시선 강탈', sec: '0~3초', why: '뺨을 때리듯 시선을 붙잡는 한 문장', from: 0, to: 3 },
    { i: 1, key: 'salt', t: '상처에 소금', sec: '3~6초', why: '겪고 있는 고통을 정확히 짚어 공감', from: 3, to: 6 },
    { i: 2, key: 'trust', t: '신뢰도 증명', sec: '6~9초', why: '왜 내 말을 들어야 하는지 권위', from: 6, to: 9 },
    { i: 3, key: 'reward', t: '확실한 보상', sec: '9~12초', why: '끝까지 봐야 얻는 이득을 못 박기', from: 9, to: 12 },
    { i: 4, key: 'bridge', t: '본론 진입 다리', sec: '12~15초', why: '지루함 없이 본론으로 미끄러뜨리기', from: 12, to: 15 }
  ];

  function zoneLines(rows, total) {
    var out = [[], [], [], [], []];
    var spans = [];
    var scale = total > 0 && total < 15 ? (total / 15) : 1; /* 15초보다 짧은 영상은 비율로 환산 */
    rows.forEach(function (r, idx) {
      var rg = rangeOf(r.time);
      var start = rg ? rg.start : (rows.length ? (idx / rows.length) * total : 0);
      var end = rg ? rg.end : start + 1;
      if (scale !== 1) { start = start / scale; end = end / scale; }
      spans.push({ line: r.line, time: r.time, start: start, end: end, idx: idx });
      if (start >= 15) return; /* 15초 이후는 본론 — 5단계 밖 */
      var zone = 0;
      ZONES.forEach(function (z, i) { if (start >= z.from) zone = i; });
      out[zone].push({ line: r.line, time: r.time });
    });
    /* 대사 한 줄이 여러 단계를 덮으면(예: 5~11초 행), 빈 단계에도 그 대사를 이어서 보여 줍니다 */
    ZONES.forEach(function (z, i) {
      if (out[i].length) return;
      var hit = null;
      for (var k = 0; k < spans.length; k++) {
        if (spans[k].end > z.from + 0.2 && spans[k].start < z.to) { hit = spans[k]; break; }
      }
      if (hit) out[i].push({ line: hit.line, time: hit.time });
    });
    return out;
  }

  function fiveStepPanel(item) {
    var rows = scriptRows(item);
    if (!rows.length) return '';
    var total = secOf(rows);
    var lines = zoneLines(rows, total);
    var filled = lines.filter(function (l) { return l.length; }).length;

    var cards = ZONES.map(function (z) {
      var got = lines[z.i];
      var has = got.length > 0;
      return '<div class="hk-step' + (has ? ' is-on' : '') + '">' +
        '<span class="hk-step__no">' + (z.i + 1) + '</span>' +
        '<div class="hk-step__body">' +
          '<p class="hk-step__head"><b>' + esc(z.t) + '</b><span>' + esc(z.sec) + '</span>' +
            '<i class="hk-step__dot" aria-hidden="true"></i></p>' +
          '<p class="hk-step__why">' + esc(z.why) + '</p>' +
          (has
            ? '<p class="hk-step__line">' + got.map(function (t) {
                var tm = S(t.time).replace(/\s*초$/, '');
                return (tm ? '<span class="hk-step__time">' + esc(tm) + '</span>' : '') + '“' + esc(t.line) + '”';
              }).join(' ') + '</p>'
            : '<p class="hk-step__line is-empty">이 구간 대사가 비어 있어요</p>') +
        '</div></div>';
    }).join('');

    var first = S(rows[0] && rows[0].line);
    var last = S(rows[rows.length - 1] && rows[rows.length - 1].line);
    var looped = /방금|아까|처음\s*말한|다시\s*말한|여기서\s*부터/.test(last);
    return '<section class="section hk-five" data-hk-five="1">' +
      '<div class="section__head"><h3>초반 15초 5단계 구조</h3>' +
        '<span class="pill ' + (filled === 5 ? 'pill--ok' : 'pill--line') + '">' + filled + '/5 구간 채움</span></div>' +
      '<p class="hint" style="margin:-2px 2px 10px">메가 히트 대본은 초반 15초가 이 다섯 칸으로 쪼개져 있어요 · 대본 시간표를 보고 자동으로 얹었습니다</p>' +
      '<div class="hk-steps">' + cards + '</div>' +
      '<div class="hk-loop' + (looped ? ' is-on' : '') + '">' +
        '<p class="hk-loop__t">무한 동력 루프 · 마지막 문장 → 첫 문장</p>' +
        '<p class="hk-loop__d">' + (looped
          ? '마지막 문장이 첫 문장으로 되돌아가는 표현을 쓰고 있어요 — 끝난 줄 모르고 다시 보게 됩니다'
          : '마지막 문장을 <b>“방금 말한 …”</b>처럼 끊어 첫 문장으로 이어지게 만들면 시청 지속 시간이 올라가요') + '</p>' +
        '<div class="hk-loop__pair">' +
          '<span><i>첫 문장</i>' + (first ? esc(first) : '—') + '</span>' +
          '<span><i>마지막 문장</i>' + (last ? esc(last) : '—') + '</span>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ── '1초 컷' 자가 진단 5 ─────────────────────────────────── */
  function autoChecks(item) {
    var p = planOf(item);
    var sm = (typeof p.summary === 'string') ? {} : O(p.summary);
    var rows = scriptRows(item);
    var head = rows.slice(0, 2).map(function (r) { return r.line; }).join(' ');
    var first = S(rows[0] && rows[0].line);
    var hk = O(sm.hook3s);
    var res = {};

    /* ① 첫 3초에 자막·시각 효과 */
    var firstStart = rows.length ? rangeOf(rows[0].time) : null;
    var hasCaption = S(hk.caption).length > 0 || first.length > 0;
    res.first3 = (rows.length && (!firstStart || firstStart.start <= 0.6) && hasCaption)
      ? { s: 'ok', m: S(hk.caption) ? '첫 자막 “' + S(hk.caption) + '”' : '첫 대사부터 바로 읽힙니다' }
      : { s: 'warn', m: '첫 장면에 자막이 늦게 나옵니다' };

    /* ② 인사말 */
    var greet = /(안녕하세요|안녕하십니까|반갑습니다|채널입니다|스튜디오입니다|입니다\s*[,!.]?\s*오늘은)/.test(head) ||
      (/오늘은/.test(head) && /보여\s*드리(겠|ㄹ)/.test(head));
    res.nohello = greet
      ? { s: 'warn', m: '초반에 인사·소개로 시작합니다 — 첫 문장부터 바꾸세요' }
      : { s: 'ok', m: '인사말 없이 바로 들어갑니다' };

    /* ③ 구체적 수치 */
    var vague = /(대박|엄청|어마어마|무지|굉장히|정말\s*많)/.test(head);
    var digit = /\d/.test(head);
    res.number = !vague && digit
      ? { s: 'ok', m: '첫 문장에 숫자가 들어 있습니다' }
      : vague
        ? { s: 'warn', m: '“' + (head.match(/(대박|엄청|어마어마|무지|굉장히)[^\s]*/) || ['대박'])[0] + '” 같은 뭉뚱그린 말이 있어요 — 숫자로 바꾸세요' }
        : (digit ? { s: 'ok', m: '숫자를 쓰고 있습니다' } : { s: 'warn', m: '숫자가 없습니다 — %, 배, cm, 원, 초 중 하나를 넣으세요' });

    /* ④ 낯선 사람도 멈출까 — 자동 판정 불가 */
    res.stranger = { s: 'manual', m: '직접 판단 — 내가 모르는 사람이 찍었어도 멈출 장면인지' };

    /* ⑤ 제목·썸네일과 후킹 문장 맞물림 */
    var covers = A(p.cover_titles).length ? A(p.cover_titles) : A(sm.cover_titles);
    covers = covers.map(function (x) { return S(O(x).title || x); }).filter(Boolean);
    var thumb = S(O(sm.thumbnail).main);
    var pool = S(covers.join(' ')) + ' ' + thumb;
    var tokens = pool.replace(/[^\uAC00-\uD7A3a-zA-Z0-9 ]/g, ' ').split(/\s+/).filter(function (w) { return w.length >= 2; });
    var hookText = (S(hk.line) + ' ' + first).replace(/\s+/g, ' ');
    var hit = tokens.filter(function (w) { return hookText.indexOf(w) >= 0; });
    res.match = (covers.length || thumb)
      ? (hit.length ? { s: 'ok', m: '겹치는 단어 “' + hit[0] + '”' } : { s: 'warn', m: '제목·커버와 첫 문장에 겹치는 단어가 없어요' })
      : { s: 'manual', m: '커버 제목이 아직 없습니다' };

    return res;
  }

  function autoBadge(a) {
    if (!a) return '';
    if (a.s === 'ok') return '<span class="hk-auto is-ok">자동 통과</span>';
    if (a.s === 'warn') return '<span class="hk-auto is-warn">자동 주의</span>';
    return '<span class="hk-auto">직접 확인</span>';
  }

  function oneCutPanel(item) {
    var rows = scriptRows(item);
    if (!rows.length) return '';
    var locked = !!(item && item.sample);
    var auto = autoChecks(item);
    var warns = Object.keys(auto).filter(function (k) { return auto[k].s === 'warn'; }).length;
    var items = A(DATA.oneCut);

    return '<section class="section hk-cut" data-hk-cut="1">' +
      '<div class="section__head"><h3>1초 컷 자가 진단</h3>' +
        (warns
          ? '<span class="pill pill--wait">자동 주의 ' + warns + '</span>'
          : '<span class="pill pill--ok">자동 점검 통과</span>') + '</div>' +
      '<p class="hint" style="margin:-2px 2px 10px">대본을 소리 내어 읽기 전에, 첫 3초만 세 번 보고 5개를 확인하세요 · <b>자동</b> 표시는 대본에서 먼저 짚어 둔 것입니다</p>' +
      '<div class="checklist">' +
        items.map(function (x, i) {
          var a = auto[x.auto || x.id];
          return '<label class="check hk-cut__row">' +
            '<input type="checkbox" data-check="cut-' + i + '"' + (locked ? ' disabled' : '') + '>' +
            '<span class="check__text"><span class="hk-cut__t">' + esc(x.t) + ' ' + autoBadge(a) + '</span>' +
              (a && a.m ? '<span class="hk-cut__m">' + esc(a.m) + '</span>' : '') +
              (x.fix ? '<span class="hk-cut__fix">고치는 법 · ' + esc(x.fix) + '</span>' : '') +
            '</span></label>';
        }).join('') +
      '</div></section>';
  }

  /* ── 생산 팁 (촬영 · 편집 · 올리기) ──────────────────────── */
  function prodTipsHtml(item) {
    var pr = DATA.prod || {};
    var blocks = [
      { k: 'shoot', e: '🎥', t: '촬영', d: '첫 장면에서 안 넘기게', items: pr.shoot },
      { k: 'edit', e: '✂️', t: '캡컷 편집', d: '자르고 · 바꾸고 · 소리 넣는 순서', items: pr.edit },
      { k: 'upload', e: '📤', t: '올리기', d: '캡션 첫 줄 · 커버 · 24시간', items: pr.upload }
    ].filter(function (b) { return A(b.items).length; });
    if (!blocks.length) return '';
    var locked = !!(item && item.sample);

    return '<section class="section hk-prod" data-hk-prod="1">' +
      '<div class="section__head"><h3>촬영 · 편집 · 올리기 실전 팁</h3>' +
        '<span class="hint">찍기 전에 한 번, 내보내기 전에 한 번</span></div>' +
      '<div class="hk-prod__grid">' +
        blocks.map(function (b) {
          return '<div class="hk-prod__card">' +
            '<p class="hk-prod__head"><span>' + b.e + '</span><b>' + esc(b.t) + '</b><i>' + esc(b.d) + '</i></p>' +
            '<ul class="hk-prod__list">' + A(b.items).map(function (x) { return '<li>' + esc(S(O(x).text || x)) + '</li>'; }).join('') + '</ul>' +
          '</div>';
        }).join('') +
      '</div>' +
      '<div class="hk-min">' +
        '<p class="hk-min__t">올리기 전 1분 확인표 10 <span>· 폰으로 세 번 돌려 보기 (①소리 켜고 1~3 ②끄고 4~7 ③멈춰서 8~10)</span></p>' +
        '<div class="checklist checklist--prep">' + A(pr.check10).map(function (t, i) {
          return '<label class="check hk-min__row"><input type="checkbox" data-check="pub-' + i + '"' + (locked ? ' disabled' : '') + '>' +
            '<span class="check__text"><b class="hk-min__n">' + (i + 1) + '</b> ' + esc(t) + '</span></label>';
        }).join('') + '</div>' +
      '</div></section>';
  }

  /* ── 라이브러리 카드에서 쓰는 공통 ───────────────────────── */
  function highlight(slot) {
    return esc(slot).replace(/\[([^\]]+)\]/g, '<span class="hook-slot">[$1]</span>');
  }

  return {
    fiveStepPanel: fiveStepPanel,
    oneCutPanel: oneCutPanel,
    prodTipsHtml: prodTipsHtml,
    highlight: highlight,
    autoChecks: autoChecks
  };
})();
