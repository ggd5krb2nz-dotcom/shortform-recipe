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
(function(){
if(window.__rareThumb)return;window.__rareThumb=1;
var st=document.createElement('style');st.id='rare-thumb-style';
st.textContent='.rare-grid-thumb{grid-template-columns:repeat(auto-fill,minmax(152px,1fr))!important;gap:9px!important}.rare-card--thumb{padding:0!important;gap:0!important;display:block;overflow:hidden}.rare-card__cover{position:relative;display:block;width:100%;aspect-ratio:9/16;overflow:hidden;background:linear-gradient(160deg,#EDE9FB,#DCD4F6);border-radius:13px 13px 0 0}.rare-card__img{display:block;width:100%;height:100%;object-fit:cover}.rare-card__ph{position:absolute;inset:0;display:grid;place-items:center;font-size:13px;font-weight:800;color:#7A6BB8}.rare-card__badges{position:absolute;top:8px;left:8px;right:8px;display:flex;gap:5px;flex-wrap:wrap}.rare-card__top-badge{padding:3px 8px;border-radius:7px;background:#6C5CE7;color:#fff;font-size:10.5px;font-weight:900}.rare-card__rank{padding:3px 7px;border-radius:7px;background:rgba(23,20,43,.72);color:#fff;font-size:10.5px;font-weight:800}.rare-card__wait{padding:3px 7px;border-radius:7px;background:rgba(255,255,255,.92);color:#7A6BB8;font-size:10.5px;font-weight:800}.rare-card__play{position:absolute;right:8px;bottom:34px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:rgba(23,20,43,.55);color:#fff;font-size:10px}.rare-card__views{position:absolute;left:8px;bottom:8px;padding:3px 8px;border-radius:7px;background:rgba(23,20,43,.72);color:#fff;font-size:11px;font-weight:800}.rare-card__body{display:grid;gap:5px;padding:10px 12px 12px}.rare-card__t{font-size:13px;font-weight:750;color:#1B1830;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.rare-card__foot{display:flex;align-items:center;gap:7px;flex-wrap:wrap}.rare-card__who{font-size:11px;font-weight:800;color:#5443C9}.rare-card__stat{font-size:11px;font-weight:700;color:#7A7590}.rare-card__cat2{font-size:10.5px;font-weight:700;color:#B0ACC0}';
document.head.appendChild(st);
function e(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function n(v){var s=String(v==null?'':v).replace(/[,\s]/g,'');if(!s)return null;var m=s.match(/^([\d.]+)(만|천|억|k|m)?$/i);if(!m)return null;var x=parseFloat(m[1]);if(isNaN(x))return null;var u=(m[2]||'').toLowerCase();if(u==='만'||u==='m')x*=10000;else if(u==='천'||u==='k')x*=1000;else if(u==='억')x*=100000000;return x}
function o(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}
function h(v){return v!=null&&String(v).trim()!==''}
function build(){
var host=document.getElementById('rare-host');if(!host)return;
var grid=host.querySelector('.rare-list__grid');if(!grid)return;
if(grid.getAttribute('data-v2'))return;
var items=[];try{items=JSON.parse(localStorage.getItem('sfs.reelreq.v1')||'[]')}catch(x){return}
if(!items.length)return;
var rk=items.filter(function(i){return n(o(i.metrics).likes)!=null}).sort(function(a,b){return n(o(b.metrics).likes)-n(o(a.metrics).likes)});
grid.className='rare-list__grid rare-grid-thumb';
grid.innerHTML=items.map(function(it){
var d=it.status==='completed',m=o(it.metrics),mt=o(it.meta),r=0;
for(var k=0;k<rk.length;k++)if(rk[k].id===it.id)r=k+1;
var t=d&&h(o(it.analysis).verdict)?String(o(it.analysis).verdict):(h(mt.caption)?String(mt.caption).split('\n')[0]:(h(mt.author)?'@'+mt.author:String(it.url||'')));
if(t.length>60)t=t.slice(0,59)+'…';
var v=h(m.views)?String(m.views):'',l=h(m.likes)?String(m.likes):'',c=h(m.comments)?String(m.comments):'';
return '<button class="rare-card rare-card--thumb" data-rare-open="'+e(it.id)+'"><span class="rare-card__cover">'+(h(mt.thumbnail)?'<img class="rare-card__img" src="'+e(mt.thumbnail)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'<span class="rare-card__ph">'+e(String(it.cat||'릴스').split('·')[0])+'</span>')+'<span class="rare-card__badges">'+(r&&r<=3?'<span class="rare-card__top-badge">TOP '+r+'</span>':'')+(r>3?'<span class="rare-card__rank">'+r+'위</span>':'')+(!d?'<span class="rare-card__wait">요청됨</span>':'')+'</span><span class="rare-card__play">▶</span>'+(v?'<span class="rare-card__views">▶ '+e(v)+'</span>':(l?'<span class="rare-card__views">♥ '+e(l)+'</span>':''))+'</span><span class="rare-card__body"><span class="rare-card__t">'+e(t)+'</span><span class="rare-card__foot">'+(h(mt.author)?'<span class="rare-card__who">@'+e(mt.author)+'</span>':'')+(l?'<span class="rare-card__stat">♥ '+e(l)+'</span>':'')+(c?'<span class="rare-card__stat">💬 '+e(c)+'</span>':'')+'</span><span class="rare-card__cat2">'+e(it.cat||'업종 미지정')+'</span></span></button>';
}).join('');
grid.setAttribute('data-v2','1');
}
function go(){build();if(typeof MutationObserver!=='undefined'){new MutationObserver(build).observe(document.body,{childList:true,subtree:true})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
