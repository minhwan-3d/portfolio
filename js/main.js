/* 포트폴리오 동작 파일 — 보통은 수정할 필요가 없습니다. 내용은 data/data.js 에서 바꾸세요. */

(function () {

  'use strict';

  var D = window.SITE_DATA || {};

  var $ = function (s, r) { return (r || document).querySelector(s); };

  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var isPh = function (v) { return !v || /^\s*\[.*\]\s*$/.test(v); };

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var cats = D.categories || [];

  var works = D.works || [];

  var TABS = [{ key: 'video', label: '게임 플레이 영상' }, { key: 'all', label: '전체보기' }];

  var IMG_KEYS = [['final', 'FINAL RENDER'], ['wireframe', 'WIREFRAME'], ['uv', 'UV'], ['texture', 'TEXTURE'], ['basecolor', 'BASE COLOR'], ['normal', 'NORMAL MAP']];

  function sketchId(w) { var m = String(w.sketchfab || '').match(/([a-f0-9]{32})/); return m ? m[1] : ''; }

  function tabCount(w, key) {

    if (key === 'compare') return comparisonPairs(w).length;

    if (key === 'video') return vids(w).length;

    if (key === '3d') return sketchId(w) ? 1 : 0;

    if (key === 'all') { var t = 0, k = 0; IMG_KEYS.forEach(function (x) { var n = imgs(w, x[0]).length; t += n; if (n) k++; }); return k >= 2 ? t : 0; }

    return imgs(w, key).length;

  }

  /* ---------- 자료 도우미 ---------- */

  function resolve(w, src) {

    if (!src) return '';

    if (/^(https?:|\/|assets\/|data:)/.test(src)) return src;

    return (w.folder || 'assets/works/' + w.id + '/').replace(/\/?$/, '/') + src;

  }

  function comparisonPairs(w) {

    var finals = imgs(w, 'final'), wires = imgs(w, 'wireframe');

    return (w.comparisons || []).map(function (pair) {

      var f = resolve(w, pair.final), wire = resolve(w, pair.wireframe);

      if (!finals.some(function (x) { return x.src === f; }) || !wires.some(function (x) { return x.src === wire; })) return null;

      return { title: pair.title || '', final: f, wireframe: wire, ratio: pair.ratio || w.comparisonRatio || '16/9' };

    }).filter(Boolean);

  }

  function imgs(w, key) {

    return ((w.images || {})[key] || []).map(function (x) {

      var o = typeof x === 'string' ? { src: x, caption: '' } : x;

      return { src: resolve(w, o.src), caption: o.caption || '' };

    }).filter(function (o) { return o.src; });

  }

  function vids(w) {

    return (w.videos || []).map(function (v) {

      var o = typeof v === 'string' ? { url: v } : v;

      var m = String(o.url || '').match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/) || (/^[\w-]{11}$/.test(o.url || '') ? [0, o.url] : null);

      return m ? { id: m[1], title: o.title || '', url: 'https://www.youtube.com/watch?v=' + m[1] } : null;

    }).filter(Boolean);

  }

  function cover(w) {

    if (w.cover) return resolve(w, w.cover);

    var f = imgs(w, 'final')[0] || imgs(w, 'wireframe')[0] || imgs(w, 'uv')[0] || imgs(w, 'texture')[0];

    return f ? f.src : '';

  }

  function paras(v) { return (Array.isArray(v) ? v : String(v || '').split(/\n{2,}/)).filter(Boolean); }

  var GEAR_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2l1.4 2.6 2.9-.7.7 2.9 2.6 1.4-1.1 2.8 1.1 2.8-2.6 1.4-.7 2.9-2.9-.7L12 22l-1.4-2.6-2.9.7-.7-2.9L4.4 15.8l1.1-2.8-1.1-2.8L7 8.8l.7-2.9 2.9.7z"/></svg>';

  function ph(text) { return '<div class="ph-tile">' + GEAR_ICON + '<span>' + esc(text || 'IMAGE') + '</span></div>'; }

  /* 이미지 로드 시 부드럽게 표시, 실패하면 자리표시 */

  function bindImgs(root) {

    $$('img[data-fade]', root).forEach(function (im) {

      var ok = function () { im.classList.add('ok'); };

      im.addEventListener('load', ok);

      im.addEventListener('error', function () {

        var p = im.parentNode;

        im.remove();

        if (p && p.classList.contains('thumb')) p.insertAdjacentHTML('beforeend', ph('NO IMAGE'));

      });

      if (im.complete && im.naturalWidth) ok();

    });

  }

  /* ---------- 홈 ---------- */

  function buildHome() {

    var n = D.name || {};

    $('#nameKo').textContent = n.ko || '';

    $('#nameEn').textContent = n.en || '';

    $('#heroEyebrow').textContent = (D.hero || {}).eyebrow || '';

    $('#tagline').textContent = (D.hero || {}).tagline || '';

    $('#footName').textContent = (n.en || '') + (n.ko ? '  ' + n.ko : '');

    $('#year').textContent = new Date().getFullYear() + ' ' + (n.en || '');

    var h = D.hero || {};

    $('#heroCta').setAttribute('href', h.workId ? '#/work/' + encodeURIComponent(h.workId) : '#graduation');

    if (h.image) {

      var bg = $('#heroBg'), im = new Image();

      im.onload = function () { bg.style.setProperty('--hero-img', 'url("' + new URL(h.image, document.baseURI).href.replace(/"/g, '%22') + '")'); bg.classList.add('has'); document.body.classList.add('has-hero'); };

      im.src = h.image;

    }

    var em = (D.contact || {}).email;

    if (!isPh(em)) { var hm = $('#heroMail'); hm.hidden = false; hm.textContent = em; hm.href = 'mailto:' + em; }

    buildHeroArt(); buildCorners();

  }

  /* 시계공방 컨셉: 문자판 눈금 + 맞물린 톱니바퀴 + 초침 (스크롤하면 톱니가 함께 돈다) */

  var gearsEls = [];

  function gearPath(cx, cy, teeth, ro, ri) {

    var d = '', step = Math.PI * 2 / teeth;

    for (var i = 0; i < teeth; i++) {

      var a = i * step, pts = [[ri, a - step * .28], [ro, a - step * .15], [ro, a + step * .15], [ri, a + step * .28]];

      for (var j = 0; j < 4; j++) d += (i === 0 && j === 0 ? 'M' : 'L') + (cx + pts[j][0] * Math.cos(pts[j][1])).toFixed(1) + ' ' + (cy + pts[j][0] * Math.sin(pts[j][1])).toFixed(1) + ' ';

    }

    return d + 'Z';

  }

  function gearSVG(cx, cy, teeth, ro, ri, spokes, cls) {

    var s = '<g class="' + cls + '" style="transform-origin:' + cx + 'px ' + cy + 'px"><path class="g" d="' + gearPath(cx, cy, teeth, ro, ri) + '"/>';

    s += '<circle class="g" cx="' + cx + '" cy="' + cy + '" r="' + (ri * .82) + '"/><circle class="g" cx="' + cx + '" cy="' + cy + '" r="' + (ri * .16) + '"/>';

    for (var i = 0; i < spokes; i++) {

      var a = i * Math.PI * 2 / spokes;

      s += '<line class="g" x1="' + (cx + ri * .16 * Math.cos(a)).toFixed(1) + '" y1="' + (cy + ri * .16 * Math.sin(a)).toFixed(1) + '" x2="' + (cx + ri * .82 * Math.cos(a)).toFixed(1) + '" y2="' + (cy + ri * .82 * Math.sin(a)).toFixed(1) + '"/>';

    }

    return s + '</g>';

  }

  function buildHeroArt() {

    var svg = $('#heroArt'), s = '<circle class="g" cx="500" cy="500" r="470"/><circle class="g" cx="500" cy="500" r="440"/>';

    for (var i = 0; i < 60; i++) {

      var a = i * Math.PI / 30, big = i % 5 === 0, r1 = big ? 400 : 420;

      s += '<line class="tick' + (big ? ' h' : '') + '" x1="' + (500 + r1 * Math.sin(a)).toFixed(1) + '" y1="' + (500 - r1 * Math.cos(a)).toFixed(1) + '" x2="' + (500 + 440 * Math.sin(a)).toFixed(1) + '" y2="' + (500 - 440 * Math.cos(a)).toFixed(1) + '"/>';

    }

    var bx = 500 + 385 * Math.cos(-.62), by = 500 + 385 * Math.sin(-.62);

    s += '<g id="gA">' + gearSVG(500, 500, 48, 290, 268, 6, 'spin') + '</g>';

    s += '<g id="gB">' + gearSVG(bx, by, 16, 100, 80, 5, 'spin r') + '</g>';

    s += '<line class="sec" x1="500" y1="500" x2="500" y2="70"/><circle cx="500" cy="500" r="4" fill="#b39a6b"/>';

    svg.innerHTML = s;

    gearsEls = [{ el: $('#gA', svg), cx: 500, cy: 500, k: .06 }, { el: $('#gB', svg), cx: bx, cy: by, k: -.18 }];

  }

  function onScrollGears() {

    var y = window.pageYOffset;

    if (y > innerHeight * 1.5) return;

    gearsEls.forEach(function (g) { g.el.setAttribute('transform', 'rotate(' + (y * g.k).toFixed(2) + ' ' + g.cx.toFixed(1) + ' ' + g.cy.toFixed(1) + ')'); });

  }

  /* 모서리 톱니: 꽉 찬 톱니바퀴 두 쌍이 계속 천천히 돌고, 스크롤하면 더 빨리 돈다 */

  var cornerGears = [];

  function solidGear(cx, cy, teeth, ro, ri, hole) {

    var step = Math.PI * 2 / teeth, d = '';

    function pts(i) { var a = i * step; return [[ri, a - step * .3], [ro, a - step * .17], [ro, a + step * .17], [ri, a + step * .3]].map(function (q) { return [cx + q[0] * Math.cos(q[1]), cy + q[0] * Math.sin(q[1])]; }); }

    for (var i = 0; i < teeth; i++) {

      var p = pts(i), n = pts((i + 1) % teeth)[0];

      d += (i ? 'L' : 'M') + p[0][0].toFixed(1) + ' ' + p[0][1].toFixed(1) + 'L' + p[1][0].toFixed(1) + ' ' + p[1][1].toFixed(1) + 'L' + p[2][0].toFixed(1) + ' ' + p[2][1].toFixed(1) + 'L' + p[3][0].toFixed(1) + ' ' + p[3][1].toFixed(1) + 'A' + ri + ' ' + ri + ' 0 0 1 ' + n[0].toFixed(1) + ' ' + n[1].toFixed(1);

    }

    d += 'Z M' + (cx + hole) + ' ' + cy + 'A' + hole + ' ' + hole + ' 0 1 0 ' + (cx - hole) + ' ' + cy + 'A' + hole + ' ' + hole + ' 0 1 0 ' + (cx + hole) + ' ' + cy + 'Z';

    return '<path class="cg" fill-rule="evenodd" d="' + d + '"/><circle class="cg-ring" cx="' + cx + '" cy="' + cy + '" r="' + (hole * 1.9) + '"/>';

  }

  function gearPair(cls, vb, big, small) {

    // big, small = {cx,cy,t,ro,ri,h}; 두 톱니는 가로로 맞물림. 작은 톱니는 반 칸 어긋나게 시작

    var svg = '<svg class="' + cls + '" viewBox="0 0 ' + vb + ' ' + vb + '"><g id="' + cls + 'A">' + solidGear(big.cx, big.cy, big.t, big.ro, big.ri, big.h) + '</g><g id="' + cls + 'B">' + solidGear(small.cx, small.cy, small.t, small.ro, small.ri, small.h) + '</g></svg>';

    return svg;

  }

  function buildCorners() {

    var box = $('#cornerGears');

    box.innerHTML =

      gearPair('br', 560, { cx: 420, cy: 420, t: 12, ro: 160, ri: 138, h: 46 }, { cx: 172, cy: 420, t: 8, ro: 107, ri: 92, h: 30 }) +

      gearPair('tl', 420, { cx: 70, cy: 70, t: 10, ro: 130, ri: 112, h: 38 }, { cx: 263, cy: 70, t: 6, ro: 82, ri: 66, h: 22 });

    cornerGears = [

      { a: $('#brA'), b: $('#brB'), ca: [420, 420], cb: [172, 420], ta: 12, tb: 8, dir: 1, idle: 2.2 },

      { a: $('#tlA'), b: $('#tlB'), ca: [70, 70], cb: [263, 70], ta: 10, tb: 6, dir: -1, idle: 2.6 }

    ];

    requestAnimationFrame(spinCorners);

  }

  var t0 = performance.now();

  function spinCorners(now) {

    var y = window.pageYOffset, t = reduce ? 0 : (now - t0) / 1000;

    cornerGears.forEach(function (g) {

      var al = g.dir * (t * g.idle + y * .045), be = -al * g.ta / g.tb + 180 / g.tb;

      g.a.setAttribute('transform', 'rotate(' + al.toFixed(2) + ' ' + g.ca[0] + ' ' + g.ca[1] + ')');

      g.b.setAttribute('transform', 'rotate(' + be.toFixed(2) + ' ' + g.cb[0] + ' ' + g.cb[1] + ')');

    });

    if (!reduce) requestAnimationFrame(spinCorners);

  }

  /* ---------- ABOUT / CONTACT ---------- */

  function buildAbout() {

    var a = D.about || {}, t = $('#aboutText'), html = '';

    if (a.photo) html += '<img class="about-photo" src="' + esc(a.photo) + '" alt="' + esc((D.name || {}).ko || '') + '">';

    html += paras(a.intro).map(function (p) { return '<p' + (isPh(p) ? ' class="ph"' : '') + '>' + esc(p) + '</p>'; }).join('');

    t.innerHTML = html || '<p class="ph">[자기소개를 입력하세요]</p>';

    var sw = (a.software || []).map(function (x) { var o = typeof x === 'string' ? { name: x } : x; return '<li>' + (o.icon ? '<span class="soft-icon"><img src="' + esc(o.icon) + '" alt="" width="36" height="36" loading="lazy"></span>' : '') + '<span>' + esc(o.name) + '</span></li>'; }).join('');

    $('#softList').innerHTML = sw || '<li class="ph">[사용 가능한 프로그램을 입력하세요]</li>';

    var tl = (a.timeline || []);

    $('#timeline').innerHTML = tl.length ? '<h3 class="label">HISTORY</h3><ul class="tl">' + tl.map(function (x) {

      return '<li><em>' + esc(x.period) + '</em>' + esc(x.title) + (x.desc ? '<small>' + esc(x.desc) + '</small>' : '') + '</li>';

    }).join('') + '</ul>' : '';

    var resume = D.resume || 'assets/resume.pdf';

    ['#resumeBtn', '#resumeBtn2'].forEach(function (id) { var b = $(id); b.setAttribute('href', resume); });

    if (/^https?:/.test(location.protocol) && window.fetch) {

      fetch(resume, { method: 'HEAD' }).then(function (r) {

        if (!r.ok) throw 0;

      }).catch(function () {

        ['#resumeBtn', '#resumeBtn2'].forEach(function (id) { var b = $(id); b.classList.add('pending'); b.textContent = '이력서 PDF 준비 중'; b.removeAttribute('download'); });

      });

    }

  }

  function buildContact() {

    var c = D.contact || {}, rows = '';

    function row(k, v, href) {

      if (v == null || v === '') return;

      var bad = isPh(v);

      rows += (!bad && href ? '<a href="' + esc(href) + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '') : '<div') + '><span class="k">' + esc(k) + '</span><span class="v' + (bad ? ' ph' : '') + '">' + esc(v) + '</span>' + (!bad && href ? '</a>' : '</div>');

    }

    row('EMAIL', c.email, 'mailto:' + c.email);

    row('PHONE', c.phone, 'tel:' + String(c.phone || '').replace(/[^\d+]/g, ''));

    (c.links || []).forEach(function (l) { row(String(l.label || '').toUpperCase(), l.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), l.url); });

    $('#contactList').innerHTML = rows;

  }

  /* ---------- 작품 목록 ---------- */

  function card(w, cat) {

    var cv = cover(w);

    return '<a class="card reveal" href="#/work/' + encodeURIComponent(w.id) + '" data-work="' + esc(w.id) + '" aria-label="' + esc(w.title) + ' 상세 보기">' +

      '<div class="thumb" style="aspect-ratio:' + esc(cat.ratio || '4/5') + '">' + (cv ? '<img data-fade loading="lazy" src="' + esc(cv) + '" alt="' + esc(w.title) + '">' : ph('IMAGE')) + '</div>' +

      '<div class="cap"><h3>' + esc(w.title) + '</h3>' + (w.subtitle ? '<span>' + esc(w.subtitle) + '</span>' : '') + '</div></a>';

  }

  function buildWorks() {

    cats.forEach(function (cat) {

      var list = works.concat(D.sectionCards || []).filter(function (w) { return w.category === cat.id || (w.categories || []).indexOf(cat.id) !== -1; });

      if (cat.layout === 'feature') {

        var box = $('#gradGrid'), h = '';

        if (list[0]) {

          var w = list[0], cv = cover(w), d = paras(w.description)[0];

          h += '<div class="feature reveal"><a href="#/work/' + encodeURIComponent(w.id) + '" data-work="' + esc(w.id) + '" aria-label="' + esc(w.title) + ' 상세 보기"><div class="thumb">' + (cv ? '<img data-fade src="' + esc(cv) + '" alt="' + esc(w.title) + '">' : ph('GRADUATION PROJECT')) + '</div></a>' +

            '<div class="feature-info"><p class="eyebrow">GRADUATION PROJECT</p><h3>' + esc(w.title) + '</h3>' + (d && !isPh(d) ? '<p>' + esc(d) + '</p>' : (w.subtitle ? '<p>' + esc(w.subtitle) + '</p>' : '')) +

            '<a class="btn" href="#/work/' + encodeURIComponent(w.id) + '" data-work="' + esc(w.id) + '">작품 자세히 보기</a></div></div>';

          if (list.length > 1) h += '<div class="grid">' + list.slice(1).map(function (x) { return card(x, { ratio: x.cardRatio || '16/9' }); }).join('') + '</div>';

        } else h = emptyBox();

        box.innerHTML = h;

        bindImgs(box);

        return;

      }

      var g = $('#grid-' + cat.id);

      if (!g) return;

      g.innerHTML = list.length ? list.map(function (w) { return card(w, cat); }).join('') : emptyBox();

      bindImgs(g);

    });

  }

  function emptyBox() { return '<div class="empty reveal">' + GEAR_ICON + '<br>작품 준비 중입니다</div>'; }

  /* ---------- 상세 페이지 ---------- */

  var detail = $('#detail'), dBody = $('#dBody'), dScroll = $('#dScroll');

  var state = { current: null, inPage: false, y: 0 };

  function openDetail(w) {

    var cat = cats.filter(function (c) { return c.id === w.category; })[0] || {};

    var wasOpen = !detail.hidden;

    if (!wasOpen) state.y = window.pageYOffset;

    state.current = w;

    dBody.style.setProperty('--comparison-ratio', w.comparisonRatio || '16/9');

    var tabs = TABS.filter(function (t) { return tabCount(w, t.key); });

    var meta = '';

    if (w.year) meta += '<div><dt>YEAR</dt><dd>' + esc(w.year) + '</dd></div>';

    if (w.role) meta += '<div><dt>ROLE</dt><dd>' + esc(w.role) + '</dd></div>';

    if ((w.tools || []).length) meta += '<div><dt>SOFTWARE</dt><dd>' + esc(w.tools.join(' · ')) + '</dd></div>';

    var desc = paras(w.description).map(function (p) { return '<p' + (isPh(p) ? ' class="ph"' : '') + '>' + esc(p) + '</p>'; }).join('');

    var same = works.filter(function (x) { return x.category === w.category; }), i = same.indexOf(w);

    var prev = same[i - 1], next = same[i + 1];

    var processTools = '';
    if (w.id === 'old-clock-workshop' && w.productionProcess) {
      var icons = [['maya', 'Maya'], ['zbrush', 'ZBrush'], ['photoshop', 'Photoshop'],
        ['substance-painter', 'Substance 3D Painter'], ['unity', 'Unity']];
      processTools = '<div><h3>사용 툴</h3><ul style="display:flex;flex-wrap:wrap;gap:clamp(8px,1vw,14px);list-style:none;margin:6px 0 0;padding:0">' +
        icons.map(function (tool) {
          return '<li class="soft-icon" title="' + tool[1] + '"><img src="assets/software/' + tool[0] + '.png" alt="' + tool[1] + '" width="36" height="36"></li>';
        }).join('') + '</ul></div>';
    }
    dBody.innerHTML =

      '<header class="d-head"><p class="eyebrow">' + esc(cat.title || '') + '</p><h2 id="dTitle">' + esc(w.title) + '</h2>' + (w.subtitle ? '<p class="sub">' + esc(w.subtitle) + '</p>' : '') + (meta ? '<dl class="meta">' + meta + '</dl>' : '') + '</header>' +

      (desc ? '<div class="d-desc">' + desc + '</div>' : '') +
      (w.productionProcess ? '<section aria-labelledby="production-process-title" style="display:flex;flex-wrap:wrap;gap:12px 5%;justify-content:space-between;margin-top:36px"><div class="d-desc" style="flex:1 1 32em;min-width:0;margin-top:0"><h3 id="production-process-title">제작 과정</h3><p>' + esc(w.productionProcess) + '</p></div>' + processTools + '</section>' : '') +

      '<div class="panel" id="dPanel"></div>' +

      ((prev || next) ? '<nav class="d-nav" aria-label="이전 다음 작품">' + (prev ? '<a href="#/work/' + encodeURIComponent(prev.id) + '" data-work="' + esc(prev.id) + '"><small>← PREV</small>' + esc(prev.title) + '</a>' : '<span></span>') + (next ? '<a href="#/work/' + encodeURIComponent(next.id) + '" data-work="' + esc(next.id) + '"><small>NEXT →</small>' + esc(next.title) + '</a>' : '') + '</nav>' : '');

    document.title = w.title + ' — ' + ((D.name || {}).en || '');

    showTab(w, 'all');

    dScroll.scrollTop = 0;

    if (!wasOpen) {

      detail.hidden = false;

      document.documentElement.style.overflow = 'hidden';

      requestAnimationFrame(function () { requestAnimationFrame(function () { detail.classList.add('open'); }); });

      detail.focus({ preventScroll: true });

    }

  }

  function showTab(w, key) {

    $$('.tab', dBody).forEach(function (b) { var on = b.getAttribute('data-tab') === key; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });

    var p = $('#dPanel'), html = '';

    dBody.classList.toggle('comparing', key === 'compare' || key === 'all');

    if (key === 'compare') {

      var pairs = comparisonPairs(w), comparisonImages = [];

      html = '<p class="compare-intro">같은 구도의 최종 렌더링과 와이어프레임을 비교해 보세요. 이미지를 누르면 확대되며, 확대 화면의 좌우 화살표로 두 컷을 번갈아 볼 수 있습니다.</p><div class="comparisons">' + pairs.map(function (pair, i) {

        var title = pair.title || '비교 ' + (i + 1);

        var views = [{ src: pair.final, label: '최종 렌더링' }, { src: pair.wireframe, label: '와이어프레임' }];

        return '<section class="compare-pair" style="--comparison-ratio:' + esc(pair.ratio) + '" aria-label="' + esc(title + ' 비교') + '"><h3><span>' + ('0' + (i + 1)).slice(-2) + '</span>' + esc(title) + '</h3><div class="compare-grid">' + views.map(function (view, j) {

          var index = comparisonImages.length;

          comparisonImages.push({ src: view.src, caption: title + ' · ' + view.label });

          return '<figure class="compare-figure"><figcaption><span>' + view.label + '</span><small>' + (j ? 'WIREFRAME' : 'FINAL RENDER') + '</small></figcaption><button class="shot-btn" data-i="' + index + '" aria-label="' + esc(title + ' ' + view.label + ' 확대') + '"><img data-fade loading="lazy" src="' + esc(view.src) + '" alt="' + esc(w.title + ' · ' + title + ' · ' + view.label) + '"></button></figure>';

        }).join('') + '</div></section>';

      }).join('') + '</div>';

      p.innerHTML = html; bindImgs(p);

      $$('.shot-btn', p).forEach(function (button) { button.addEventListener('click', function () { openLB(comparisonImages, +button.getAttribute('data-i')); }); });

    } else if (key === '3d') {

      p.innerHTML = '<div class="viewer"><iframe src="https://sketchfab.com/models/' + sketchId(w) + '/embed" title="' + esc(w.title + ' 3D 뷰어') + '" loading="lazy" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe></div>';

     } else if (key === 'all' && (w.gallerySections || []).length) {

      var galleryImages = [], allPairs = comparisonPairs(w);

      html = w.gallerySections.map(function (section) {

        var sectionSources = [];

        section.groups.forEach(function (group) { group.images.forEach(function (item) { sectionSources.push(resolve(w, typeof item === 'string' ? item : item.src)); }); });

        var pairs = allPairs.filter(function (pair) { return sectionSources.indexOf(pair.final) !== -1; });

        var pairedSources = [];

        var content = '<div class="comparisons">' + pairs.map(function (pair) {

          pairedSources.push(pair.final, pair.wireframe);

          return '<section class="compare-pair" style="--comparison-ratio:' + esc(pair.ratio) + '"><h4 class="compare-title">' + esc(pair.title) + '</h4><div class="compare-grid">' + [{src:pair.final,label:'최종 렌더링'},{src:pair.wireframe,label:'와이어프레임'}].map(function (view) {

            var index = galleryImages.length;

            galleryImages.push({src:view.src,caption:pair.title + ' · ' + view.label});

            return '<figure class="compare-figure"><figcaption>' + view.label + '</figcaption><button class="shot-btn" data-i="' + index + '" aria-label="' + esc(pair.title + ' ' + view.label + ' 확대') + '"><img data-fade loading="lazy" src="' + esc(view.src) + '" alt="' + esc(pair.title + ' · ' + view.label) + '"></button></figure>';

          }).join('') + '</div></section>';

        }).join('') + '</div>';

        var baseMaps = imgs(w, 'basecolor').filter(function (o) { return sectionSources.indexOf(o.src) !== -1; });
        var normalMaps = imgs(w, 'normal');
        if (baseMaps.length) {
          content += '<div class="character-map-comparisons"><h4 class="gallery-subtitle">캐릭터 텍스처 · 베이스 컬러 / 노멀맵</h4><div class="texture-pairs">' + baseMaps.map(function (base) {
            var normal = normalMaps.filter(function (o) { return o.src === base.src.replace('_BaseMap.webp', '_Normal.webp'); })[0];
            if (!normal) return '';
            pairedSources.push(base.src, normal.src);
            var title = base.caption.replace(/^주인공 소녀 · /, '').split(' · ')[0];
            return '<section class="texture-pair" aria-label="캐릭터 ' + esc(title) + ' 텍스처 비교"><h5>' + esc(title) + '</h5><div class="texture-pair-grid">' + [{image:base,label:'베이스 컬러'},{image:normal,label:'노멀맵'}].map(function (view) {
              var index = galleryImages.length;
              galleryImages.push({src:view.image.src,caption:'캐릭터 · ' + title + ' · ' + view.label});
              return '<figure><figcaption>' + view.label + '</figcaption><button class="shot-btn" data-i="' + index + '" aria-label="캐릭터 ' + esc(title + ' ' + view.label) + ' 확대"><img data-fade loading="lazy" src="' + esc(view.image.src) + '" alt="캐릭터 ' + esc(title + ' · ' + view.label) + '"></button></figure>';
            }).join('') + '</div></section>';
          }).join('') + '</div></div>';
        }
        section.groups.forEach(function (group) {

          var remaining = group.images.filter(function (item) { return pairedSources.indexOf(resolve(w, typeof item === 'string' ? item : item.src)) === -1; });

          if (!remaining.length) return;

          content += '<h4 class="gallery-subtitle">' + esc(group.title) + '</h4><div class="organized-shots" style="--gallery-ratio:' + esc(group.ratio || '16/9') + '">' + remaining.map(function (item) {

            var o = typeof item === 'string' ? {src:item} : item, src = resolve(w,o.src), index = galleryImages.length;

            galleryImages.push({src:src,caption:o.caption || group.title});

            return '<figure class="shot"><button class="shot-btn" data-i="' + index + '" aria-label="' + esc(section.title + ' ' + group.title + ' 확대') + '"><img data-fade loading="lazy" src="' + esc(src) + '" alt="' + esc(section.title + ' · ' + (o.caption || group.title)) + '"></button>' + (o.caption ? '<figcaption>' + esc(o.caption) + '</figcaption>' : '') + '</figure>';

          }).join('') + '</div>';

        });

        return '<section class="gallery-section" aria-label="' + esc(section.title) + '"><h3 class="gallery-title">' + esc(section.title) + '</h3>' + content + '</section>';

      }).join('');

      var videoHtml = vids(w).map(function (v) {
        return '<section class="project-video"><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + v.id + '?rel=0" title="' + esc(v.title || w.title + ' 영상') + '" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div></section>';
      }).join('');
      p.innerHTML = videoHtml + html; bindImgs(p);

      $$('.shot-btn', p).forEach(function (button) { button.addEventListener('click', function () { openLB(galleryImages, +button.getAttribute('data-i')); }); });

    } else if (key === 'all') {

      var flat = [], off = 0;

      html = IMG_KEYS.map(function (g) {

        var l = imgs(w, g[0]); if (!l.length) return '';

        var h = '<h3 class="grp">' + g[1] + '</h3><div class="shots' + (l.length === 1 ? ' single' : '') + '">' + l.map(function (o, i) {

          return '<figure class="shot"><button class="shot-btn" data-i="' + (off + i) + '" aria-label="이미지 확대"><img data-fade loading="lazy" src="' + esc(o.src) + '" alt="' + esc(w.title + ' ' + g[0] + ' ' + (i + 1)) + '"></button>' + (o.caption ? '<figcaption>' + esc(o.caption) + '</figcaption>' : '') + '</figure>';

        }).join('') + '</div>';

        flat = flat.concat(l); off += l.length; return h;

      }).join('');

      p.innerHTML = html; bindImgs(p);

      $$('.shot-btn', p).forEach(function (b) { b.addEventListener('click', function () { openLB(flat, +b.getAttribute('data-i')); }); });

    } else if (key === 'video') {

      html = '<div class="videos">' + vids(w).map(function (v) {

        return '<div><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + v.id + '?rel=0" title="' + esc(v.title || w.title + ' 영상') + '" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +

          '<div class="vcap"><span>' + esc(v.title) + '</span><a href="' + v.url + '" target="_blank" rel="noopener">YouTube에서 보기 ↗</a></div></div>';

      }).join('') + '</div>';

      p.innerHTML = html;

    } else {

      var list = imgs(w, key);

      html = '<div class="shots' + (list.length === 1 ? ' single' : '') + '">' + list.map(function (o, i) {

        return '<figure class="shot' + (key === 'final' && i === 0 && list.length > 1 ? ' wide' : '') + '"><button class="shot-btn" data-i="' + i + '" aria-label="이미지 확대 ' + (i + 1) + '"><img data-fade loading="lazy" src="' + esc(o.src) + '" alt="' + esc(w.title + ' ' + key + ' ' + (i + 1)) + '"></button>' + (o.caption ? '<figcaption>' + esc(o.caption) + '</figcaption>' : '') + '</figure>';

      }).join('') + '</div>';

      p.innerHTML = html;

      bindImgs(p);

      $$('.shot-btn', p).forEach(function (b) { b.addEventListener('click', function () { openLB(list, +b.getAttribute('data-i')); }); });

    }

    p.style.animation = 'none'; void p.offsetWidth; p.style.animation = '';

  }

  function hideDetail() {

    if (detail.hidden) return;

    detail.classList.remove('open');

    document.documentElement.style.overflow = '';

    document.title = baseTitle;

    var y = state.y;

    setTimeout(function () { if (!detail.classList.contains('open')) { detail.hidden = true; dBody.innerHTML = ''; } }, 450);

    window.scrollTo({ top: y, behavior: 'instant' in window ? 'instant' : 'auto' });

  }

  function closeDetail() {

    if (state.inPage) { history.back(); return; }

    var cat = state.current ? state.current.category : '';

    history.replaceState(null, '', location.pathname + location.search + (cat ? '#' + cat : ''));

    hideDetail();

    var s = cat && document.getElementById(cat);

    if (s) s.scrollIntoView();

  }

  function route() {

    var m = location.hash.match(/^#\/work\/(.+)$/);

    if (m) {

      var id = decodeURIComponent(m[1]);

      id = (D.workAliases || {})[id] || id;

      var w = works.filter(function (x) { return x.id === id; })[0];

      if (w) { openDetail(w); return; }

    }

    state.inPage = false;

    hideDetail();

  }

  /* ---------- 확대 보기 (확대·축소·이동·스와이프) ---------- */

  var lb = $('#lb'), stage = $('#lbStage'), lbImg = $('#lbImg');

  var L = { items: [], i: 0, s: 1, x: 0, y: 0 };

  var ptr = {}, pinch0 = 0, pinchS = 1, moved = false, startX = 0, startY = 0, lastTap = 0;

  function openLB(items, i) {

    L.items = items; lb.hidden = false;

    requestAnimationFrame(function () { lb.classList.add('open'); });

    setLB(i); lb.focus({ preventScroll: true });

  }

  function closeLB() { lb.classList.remove('open'); setTimeout(function () { if (!lb.classList.contains('open')) { lb.hidden = true; lbImg.removeAttribute('src'); } }, 350); }

  function setLB(i) {

    L.i = (i + L.items.length) % L.items.length;

    var o = L.items[L.i]; L.s = 1; L.x = 0; L.y = 0; apply();

    lbImg.src = o.src; lbImg.alt = o.caption || '';

    $('#lbCap').textContent = o.caption || '';

    $('#lbCount').textContent = (L.i + 1) + ' / ' + L.items.length;

    var multi = L.items.length > 1;

    $('#lbPrev').hidden = $('#lbNext').hidden = !multi;

  }

  function clamp() {

    var w = lbImg.offsetWidth * L.s, h = lbImg.offsetHeight * L.s;

    var mx = Math.max(0, (w - stage.clientWidth) / 2), my = Math.max(0, (h - stage.clientHeight) / 2);

    L.x = Math.min(mx, Math.max(-mx, L.x)); L.y = Math.min(my, Math.max(-my, L.y));

    if (L.s <= 1) { L.x = 0; L.y = 0; }

  }

  function apply() {

    clamp();

    lbImg.style.transform = 'translate(' + L.x + 'px,' + L.y + 'px) scale(' + L.s + ')';

    stage.classList.toggle('zoomed', L.s > 1);

  }

  function zoomTo(s, px, py) {

    s = Math.min(6, Math.max(1, s));

    var r = stage.getBoundingClientRect(), cx = (px == null ? r.left + r.width / 2 : px) - (r.left + r.width / 2), cy = (py == null ? r.top + r.height / 2 : py) - (r.top + r.height / 2);

    var k = s / L.s; L.x = cx - (cx - L.x) * k; L.y = cy - (cy - L.y) * k; L.s = s; apply();

  }

  stage.addEventListener('pointerdown', function (e) {

    stage.setPointerCapture(e.pointerId);

    ptr[e.pointerId] = { x: e.clientX, y: e.clientY };

    var ids = Object.keys(ptr);

    moved = false; startX = e.clientX; startY = e.clientY;

    if (ids.length === 2) { pinch0 = dist(); pinchS = L.s; stage.classList.add('pinch'); }

    else stage.classList.add('drag');

  });

  stage.addEventListener('pointermove', function (e) {

    var p = ptr[e.pointerId]; if (!p) return;

    var ids = Object.keys(ptr);

    if (ids.length === 2) {

      p.x = e.clientX; p.y = e.clientY;

      var c = center(); L.s = Math.min(6, Math.max(1, pinchS * dist() / pinch0)); apply(); moved = true; return;

    }

    var dx = e.clientX - p.x, dy = e.clientY - p.y;

    p.x = e.clientX; p.y = e.clientY;

    if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 6) moved = true;

    if (L.s > 1) { L.x += dx; L.y += dy; apply(); }

  });

  function endPtr(e) {

    if (!ptr[e.pointerId]) return;

    var single = Object.keys(ptr).length === 1;

    delete ptr[e.pointerId];

    stage.classList.remove('pinch');

    if (!Object.keys(ptr).length) stage.classList.remove('drag');

    if (!single) return;

    var dx = e.clientX - startX, dy = e.clientY - startY;

    if (L.s <= 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) { setLB(L.i + (dx < 0 ? 1 : -1)); return; }

    if (!moved && e.type === 'pointerup') {

      var now = Date.now();

      if (L.s > 1) zoomTo(1); else zoomTo(2.5, e.clientX, e.clientY);

      lastTap = now;

    }

  }

  stage.addEventListener('pointerup', endPtr);

  stage.addEventListener('pointercancel', endPtr);

  stage.addEventListener('wheel', function (e) { e.preventDefault(); zoomTo(L.s * (e.deltaY < 0 ? 1.18 : 1 / 1.18), e.clientX, e.clientY); }, { passive: false });

  function dist() { var k = Object.keys(ptr), a = ptr[k[0]], b = ptr[k[1]]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; }

  function center() { var k = Object.keys(ptr), a = ptr[k[0]], b = ptr[k[1]]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }

  $('#lbClose').addEventListener('click', closeLB);

  $('#lbPrev').addEventListener('click', function () { setLB(L.i - 1); });

  $('#lbNext').addEventListener('click', function () { setLB(L.i + 1); });

  $('#lbIn').addEventListener('click', function () { zoomTo(L.s * 1.5); });

  $('#lbOut').addEventListener('click', function () { zoomTo(L.s / 1.5); });

  window.addEventListener('resize', function () { if (!lb.hidden) apply(); });

  document.addEventListener('keydown', function (e) {

    if (!lb.hidden && lb.classList.contains('open')) {

      if (e.key === 'Escape') closeLB();

      else if (e.key === 'ArrowLeft') setLB(L.i - 1);

      else if (e.key === 'ArrowRight') setLB(L.i + 1);

      else if (e.key === '+' || e.key === '=') zoomTo(L.s * 1.5);

      else if (e.key === '-') zoomTo(L.s / 1.5);

      return;

    }

    if (!detail.hidden && e.key === 'Escape') closeDetail();

  });

  /* ---------- 메뉴 · 스크롤 효과 ---------- */

  var nav = $('#nav'), burger = $('#burger');

  function setMenu(open) { nav.classList.toggle('nav-open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기'); document.documentElement.style.overflow = open ? 'hidden' : ''; }

  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('nav-open')); });

  $$('#navLinks a, .brand').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  function onScroll() {

    var y = window.pageYOffset, max = document.documentElement.scrollHeight - innerHeight;

    nav.classList.toggle('solid', y > 40); onScrollGears();

    $('#progress').style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0).toFixed(4) + ')';

    if (reduce) spinCorners(performance.now());

  }

  var tick = false;

  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; onScroll(); }); } }, { passive: true });

  function setupObservers() {

    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(function (r) { r.classList.add('in'); }); return; }

    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });

    $$('.reveal').forEach(function (r, i) { r.style.setProperty('--d', ((i % 3) * .08) + 's'); io.observe(r); });

    var links = $$('#navLinks a');

    var so = new IntersectionObserver(function (es) {

      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-s') === e.target.id); }); });

    }, { rootMargin: '-45% 0px -50% 0px' });

    $$('main > section').forEach(function (s) { so.observe(s); });

  }

  function buildExtras() {
    if (!$('#marquee')) return;
    var names = (D.marquee && D.marquee.length ? D.marquee : cats.map(function (c) { return c.title; })).map(esc);
    if (names.length) {
      var one = names.map(function (n) { return '<span>' + n + '</span><i></i>'; }).join(''), half = one + one + one;
      $('#marquee').innerHTML = half + half;
    }
    var pl = (D.about || {}).pipeline || [];
    $('#pipeline').innerHTML = pl.length ? '<ol class="pipe reveal">' + pl.map(function (x, i) { return '<li><b>' + String(i + 1).padStart(2, '0') + '</b>' + esc(x) + '</li>'; }).join('') + '</ol>' : '';

    var ck = D.clock || { label: 'SEOUL', tz: 'Asia/Seoul' }, cl = $('#clock');
    function tickClock() {
      try { cl.innerHTML = '<b>' + esc(ck.label) + '</b>' + new Intl.DateTimeFormat('en-GB', { timeZone: ck.tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()); } catch (e) { cl.textContent = ''; }
    }
    tickClock(); setInterval(tickClock, 1000);
    $('#toTop').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  }
  function runLoader() {
    var L = $('#loader'), root = document.documentElement, seen = false;
    if (!L) { root.classList.add('ready'); return; }
    try { seen = sessionStorage.getItem('seen'); } catch (e) {}
    if (seen || reduce || /^#\/work\//.test(location.hash)) { L.remove(); root.classList.add('ready'); return; }
    try { sessionStorage.setItem('seen', '1'); } catch (e) {}
    $('#loaderGear').innerHTML = solidGear(50, 50, 10, 40, 33, 10);
    root.style.overflow = 'hidden';
    var n = $('#loadNum'), t0 = performance.now(), dur = 1400;
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 2);
      n.textContent = Math.round(e * 100);
      if (p < 1) { requestAnimationFrame(step); return; }
      L.classList.add('done'); root.classList.add('ready'); root.style.overflow = '';
      setTimeout(function () { L.remove(); }, 1000);
    })(t0);
  }

  /* ---------- 클릭 / 시작 ---------- */

  document.addEventListener('click', function (e) {

    var a = e.target.closest && e.target.closest('[data-work]');

    if (a) state.inPage = true;

  });

  $('#dClose').addEventListener('click', closeDetail);

  $('#dBack').addEventListener('click', closeDetail);

  window.addEventListener('hashchange', route);

  var baseTitle = document.title;

  buildHome(); buildAbout(); buildWorks(); buildContact();

  buildExtras(); setupObservers(); onScroll(); route(); runLoader();

})();

