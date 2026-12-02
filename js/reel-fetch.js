/* ────────────────────────────────────────────────────────────
   숏폼레시피 스튜디오 — 🔗 릴스 링크 자동 수집
   ─────────────────────────────────────────────────────────────
   · 릴스 링크 하나를 넣으면 공개 정보(작성자 · 캡션 · 썸네일 ·
     좋아요·댓글)를 자동으로 가져와 레퍼런스 카드로 저장합니다.
   · 브라우저는 인스타그램을 직접 부를 수 없습니다(CORS 차단).
     그래서 읽기 전용 프록시(r.jina.ai)를 거쳐 인스타그램 공식
     oEmbed 응답을 받아 옵니다. 서버·키 발급이 필요 없습니다.
   · 지켜야 할 선:
       ① 비공개 계정·삭제된 릴스는 실패로 표시하고 지어내지 않습니다.
       ② 조회수는 공개 화면에 보일 때만 적고, 없으면 비워 둡니다.
       ③ 한 번에 너무 많이 부르지 않습니다(분당 20회 한도).
   ───────────────────────────────────────────────────────────── */
window.ReelFetch = (function () {
  'use strict';

  var PROXY = 'https://r.jina.ai/';
  var OEMBED = 'https://www.instagram.com/api/v1/oembed/?url=';
  var REEL_RE = /instagram\.com\/(?:[A-Za-z0-9._]+\/)?(?:reel|reels|p|tv)\/([A-Za-z0-9_-]{5,})/i;

  function S(v) { return v == null ? '' : String(v); }
  function ui() { return window.StudioUI || {}; }
  function toast(msg, opts) { if (ui().toast) ui().toast(msg, opts); }

  /* ── 주소 해석 ──────────────────────────────────────────────── */
  function parseUrl(raw) {
    var url = S(raw).trim();
    if (!url) return { ok: false, error: '릴스 링크를 넣어 주세요' };
    var m = url.match(REEL_RE);
    if (!m) {
      return {
        ok: false,
        error: '인스타그램 릴스 주소가 아니에요 · instagram.com/reel/… 형태로 붙여 주세요'
      };
    }
    var shortcode = m[1];
    return {
      ok: true,
      shortcode: shortcode,
      canonical: 'https://www.instagram.com/reel/' + shortcode + '/',
      key: shortcode
    };
  }

  /* ── 숫자 읽기 ('1.2만' · '791.1K' · '12,345') ──────────────── */
  function num(v) {
    var s = S(v).replace(/[,\s]/g, '');
    if (!s) return null;
    var m = s.match(/^([\d.]+)(만|천|억|k|m)?$/i);
    if (!m) return null;
    var n = parseFloat(m[1]);
    if (isNaN(n)) return null;
    var u = S(m[2]).toLowerCase();
    if (u === '만' || u === 'm') n *= 10000;
    else if (u === '천' || u === 'k') n *= 1000;
    else if (u === '억') n *= 100000000;
    return Math.round(n);
  }
  function pretty(n) {
    if (n == null) return '';
    if (n >= 10000) return (Math.round(n / 1000) / 10) + '만';
    return String(n);
  }

  /* ── 프록시 호출 ────────────────────────────────────────────── */
  function proxyGet(target, timeoutMs) {
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, timeoutMs || 20000);
    return fetch(PROXY + target, {
      method: 'GET',
      headers: { 'Accept': 'text/plain' },
      signal: ctrl ? ctrl.signal : undefined,
      redirect: 'follow'
    }).then(function (res) {
      clearTimeout(timer);
      if (res.status === 429) {
        var e = new Error('잠깐 쉬어야 해요 · 1분에 20번까지만 가져올 수 있어요. 조금 뒤에 다시 눌러 주세요');
        e.code = 'RATE';
        throw e;
      }
      if (!res.ok) {
        var e2 = new Error('정보를 가져오지 못했어요 (응답 ' + res.status + ')');
        e2.code = 'HTTP';
        throw e2;
      }
      return res.text();
    }).catch(function (err) {
      clearTimeout(timer);
      if (err && err.code) throw err;
      if (err && err.name === 'AbortError') {
        var e3 = new Error('응답이 너무 늦어요 · 잠시 뒤 다시 시도해 주세요');
        e3.code = 'TIMEOUT';
        throw e3;
      }
      var e4 = new Error('연결이 막혔어요 · 네트워크를 확인하고 다시 시도해 주세요');
      e4.code = 'NET';
      throw e4;
    });
  }

  function jsonFromProxyText(text) {
    var s = S(text);
    var a = s.indexOf('{');
    var b = s.lastIndexOf('}');
    if (a < 0 || b <= a) return null;
    try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
  }

  /* ── 1단계: 공식 oEmbed (작성자·캡션·썸네일) ───────────────── */
  function fetchOembed(canonical) {
    return proxyGet(OEMBED + encodeURIComponent(canonical)).then(function (text) {
      var o = jsonFromProxyText(text);
      if (!o) throw new Error('릴스 정보를 읽지 못했어요 · 링크가 맞는지 확인해 주세요');
      if (!o.title && !o.author_name) {
        throw new Error('비공개이거나 삭제된 릴스예요 · 공개된 릴스만 가져올 수 있어요');
      }
      return {
        author: S(o.author_name),
        authorUrl: S(o.author_url),
        caption: S(o.title),
        thumbnail: S(o.thumbnail_url),
        thumbW: o.thumbnail_width || null,
        thumbH: o.thumbnail_height || null
      };
    });
  }

  /* ── 2단계: 게시물 화면 글에서 반응 수 읽기(선택) ──────────── */
  function fetchMetrics(canonical) {
    return proxyGet(canonical).then(function (text) {
      var t = S(text);
      var out = { likes: '', comments: '', date: '', views: '' };
      // 인스타그램 웹은 좋아요·댓글을 "791.1K 8K" 처럼 붙여 보여 줍니다
      var m = t.match(/\n([\d.,]+[만천KkMm]?)\s+([\d.,]+[만천KkMm]?)\s*\n/);
      if (m) {
        out.likes = pretty(num(m[1])) || '';
        out.comments = pretty(num(m[2])) || '';
      }
      var d = t.match(/\n\[([A-Z][a-z]+ \d{1,2})\]\(https:\/\/www\.instagram\.com\/[^)]+\)\n/);
      if (d) out.date = d[1];
      return out;
    }).catch(function () {
      // 반응 수는 없어도 됩니다 · 실패는 조용히 넘깁니다
      return { likes: '', comments: '', date: '', views: '' };
    });
  }

  /* ── 공개 API ───────────────────────────────────────────────── */
  function info(rawUrl, opts) {
    opts = opts || {};
    var p = parseUrl(rawUrl);
    if (!p.ok) return Promise.reject(new Error(p.error));
    return fetchOembed(p.canonical).then(function (base) {
      var result = {
        ok: true,
        shortcode: p.shortcode,
        url: p.canonical,
        author: base.author,
        authorUrl: base.authorUrl,
        caption: base.caption,
        thumbnail: base.thumbnail,
        date: '',
        metrics: { likes: '', comments: '', views: '' },
        fetchedAt: new Date().toISOString(),
        source: '인스타그램 공개 oEmbed'
      };
      if (opts.withMetrics === false) return result;
      return fetchMetrics(p.canonical).then(function (m) {
        result.metrics = { likes: m.likes, comments: m.comments, views: m.views };
        result.date = m.date;
        return result;
      });
    });
  }

  return { parseUrl: parseUrl, info: info, num: num, pretty: pretty };
})();
