/* Editorial layer: navigation shell, Bible library, book chapters, reader verse tools, account dashboard.
   Everything is stored in this browser (localStorage, "bs:" prefix, shared with v2.js). */
(function () {
  'use strict';
  var $ = function (s, e) { return (e || document).querySelector(s); };
  var $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var AR = function (x) { return String(x).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('bs:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('bs:' + k, JSON.stringify(v)); } catch (e) {} }
  };
  var root = document.body.getAttribute('data-root') || '';
  var toastT;
  function toast(m) { var t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2000); }
  var solaRead = function () { try { return JSON.parse(localStorage.getItem('sola.read') || '[]'); } catch (e) { return []; } };
  var read = function () { var o = {}; solaRead().forEach(function (k) { o[k] = 1; }); var b = store.get('read', {}); Object.keys(b).forEach(function (k) { o[k] = 1; }); return o; };
  var BK = {}; (window.BOOKS || []).forEach(function (b) { BK[b[0]] = b; });
  // recent chapters, newest first: [{k:'Gen:1', t:'التكوين ١', href:'book/genesis/1.html', b, n}]
  var recentList = function () { var seen = {}, out = []; solaRead().slice().reverse().forEach(function (k) { if (seen[k]) return; seen[k] = 1; var p = k.split(':'), b = BK[p[0]]; if (b) out.push({ k: k, b: b, n: +p[1], t: b[1] + ' ' + AR(p[1]), href: 'book/' + b[2] + '/' + p[1] + '.html' }); }); return out; };
  var readIn = function (id) { var r = read(); return Object.keys(r).filter(function (k) { return k.indexOf(id + ':') === 0; }).length; };

  /* ---------- shell: sidebar collapse (desktop) and drawer (tablet) ---------- */
  var html = document.documentElement;
  var minBtn = $('[data-sbmin]');
  function paintMin() { if (minBtn) { var on = html.classList.contains('sb-min'); minBtn.setAttribute('aria-pressed', on ? 'true' : 'false'); minBtn.setAttribute('aria-label', on ? 'توسيع القائمة الجانبية' : 'طيّ القائمة الجانبية'); } }
  if (minBtn) minBtn.addEventListener('click', function () { html.classList.toggle('sb-min'); try { localStorage.setItem('bs:sbmin', html.classList.contains('sb-min') ? '1' : '0'); } catch (e) {} paintMin(); });
  paintMin();
  var side = $('#side'), scrim = $('.sb-scrim'), opener = $('[data-sbopen]');
  function drawer(on) {
    html.classList.toggle('sb-open', on); if (scrim) scrim.hidden = !on;
    if (opener) opener.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) { var a = $('a[aria-current],a', side); if (a) a.focus(); } else if (opener && document.activeElement && side.contains(document.activeElement)) opener.focus();
  }
  if (opener) opener.addEventListener('click', function () { drawer(!html.classList.contains('sb-open')); });
  if (scrim) scrim.addEventListener('click', function () { drawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && html.classList.contains('sb-open')) drawer(false); });
  // the sidebar "search" entry opens the panel where one exists
  $$('[data-search-link]').forEach(function (a) { a.addEventListener('click', function (e) { if ($('#srch') && !$('#srch.inline')) { e.preventDefault(); drawer(false); var b = $('[data-search]'); if (b) b.click(); } }); });

  /* ---------- chapter page: remember, jump, verse tools ---------- */
  var jump = $('[data-chjump]');
  if (jump) jump.addEventListener('change', function () { var rd = $('[data-reader]'); var parts = location.pathname.split('/'); parts[parts.length - 1] = jump.value + '.html'; location.href = parts.join('/'); });

  var text = $('#text');
  if (text) {
    var bar = $('#vbar'), cnt = $('[data-vcount]');
    var ref = text.getAttribute('data-ref'); // e.g. Gen.1
    var bookName = text.getAttribute('data-book-name');
    var chNum = ref.split('.')[1];
    var verses = $$('.v');
    var sel = [];
    var keyOf = function (n) { return ref + '.' + n; };
    function selected() { return verses.filter(function (v) { return v.classList.contains('sel'); }).map(function (v) { return +v.getAttribute('data-v'); }).sort(function (a, b) { return a - b; }); }
    function label(ns) {
      // contiguous runs: 1–3، 5
      var runs = [], s = ns[0], p = ns[0];
      for (var i = 1; i <= ns.length; i++) { if (ns[i] === p + 1) { p = ns[i]; continue; } runs.push(s === p ? AR(s) : AR(s) + '–' + AR(p)); s = p = ns[i]; }
      return bookName + ' ' + AR(chNum) + ': ' + runs.join('، ');
    }
    function textOf(ns) { return ns.map(function (n) { var v = $('#v' + n); var c = v.cloneNode(true); var vn = $('.vn', c); if (vn) vn.remove(); return c.textContent.trim(); }).join(' '); }
    function paintBar() {
      sel = selected();
      bar.hidden = !sel.length;
      document.body.classList.toggle('vsel-on', !!sel.length);
      if (sel.length) cnt.textContent = sel.length === 1 ? 'آية واحدة' : AR(sel.length) + ' آيات';
      var bm = store.get('bm', []), fav = store.get('fav', []);
      var has = function (list) { return sel.length && sel.every(function (n) { return list.some(function (x) { return x.v.indexOf(n) >= 0 && x.c === ref; }); }); };
      var b1 = $('[data-vact="bm"]', bar), b2 = $('[data-vact="fav"]', bar);
      b1.setAttribute('aria-pressed', has(bm) ? 'true' : 'false'); b2.setAttribute('aria-pressed', has(fav) ? 'true' : 'false');
    }
    function paintMarks() {
      var bm = store.get('bm', []), fav = store.get('fav', []);
      verses.forEach(function (v) {
        var n = +v.getAttribute('data-v');
        v.classList.toggle('is-bm', bm.some(function (x) { return x.c === ref && x.v.indexOf(n) >= 0; }));
        v.classList.toggle('is-fav', fav.some(function (x) { return x.c === ref && x.v.indexOf(n) >= 0; }));
      });
    }
    function toggleVerse(v) { var on = !v.classList.contains('sel'); v.classList.toggle('sel', on); v.setAttribute('aria-pressed', on ? 'true' : 'false'); paintBar(); }
    text.parentNode.addEventListener('click', function (e) {
      var v = e.target.closest('.v'); if (!v || window.getSelection().toString().length > 2) return;
      toggleVerse(v);
    });
    text.parentNode.addEventListener('keydown', function (e) { var v = e.target.closest && e.target.closest('.v'); if (v && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleVerse(v); } });
    function clear() { verses.forEach(function (v) { v.classList.remove('sel'); v.setAttribute('aria-pressed', 'false'); }); paintBar(); }
    function copy(str, msg) {
      var done = function () { toast(msg); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(str).then(done, fallback); else fallback();
      function fallback() { var t = document.createElement('textarea'); t.value = str; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('تعذّر النسخ'); } t.remove(); }
    }
    function saveTo(k, ns, word) {
      var list = store.get(k, []);
      var all = ns.every(function (n) { return list.some(function (x) { return x.c === ref && x.v.indexOf(n) >= 0; }); });
      if (all) {
        list = list.map(function (x) { if (x.c !== ref) return x; x.v = x.v.filter(function (n) { return ns.indexOf(n) < 0; }); return x; }).filter(function (x) { return x.v.length; });
        toast('أُزيلت من ' + word);
      } else {
        list.unshift({ c: ref, v: ns, label: label(ns), text: textOf(ns).slice(0, 400), href: location.pathname.replace(/^.*\/book\//, 'book/') + '#v' + ns[0], at: Date.now() });
        toast('أُضيفت إلى ' + word);
      }
      store.set(k, list.slice(0, 300)); paintMarks(); paintBar();
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-vact]'); if (!b) return;
      var ns = selected(); var a = b.getAttribute('data-vact');
      if (a === 'clear') return clear();
      if (!ns.length) return;
      var quote = '«' + textOf(ns) + '» (' + label(ns) + ')';
      if (a === 'copy') { copy(quote, 'نُسخت الآيات'); clear(); }
      if (a === 'bm') saveTo('bm', ns, 'العلامات');
      if (a === 'fav') saveTo('fav', ns, 'المفضلة');
      if (a === 'share') {
        var url = location.origin + location.pathname + '#v' + ns[0];
        if (navigator.share) navigator.share({ title: label(ns), text: quote, url: url }).catch(function () {});
        else copy(quote + '\n' + url, 'نُسخ النص والرابط للمشاركة');
      }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sel.length) clear(); });
    paintMarks();
  }

  /* ---------- book page: chapter grid states + start button ---------- */
  var grid = $('#chgrid');
  if (grid) {
    var r = read(), cells = $$('.chcell', grid), next = -1, any = false;
    cells.forEach(function (c, i) { var on = !!r[c.getAttribute('data-key')]; c.classList.toggle('done', on); if (on) { any = true; c.setAttribute('aria-label', c.textContent.trim() + ' · قرأته'); } });
    if (any) for (var i = 0; i < cells.length; i++) if (!cells[i].classList.contains('done')) { next = i; break; }
    if (next >= 0) { cells[next].classList.add('next'); var st = $('[data-start]'); if (st && st.getAttribute('href') !== '#') { st.href = cells[next].getAttribute('href'); $('span', st).textContent = 'تابع من الأصحاح ' + AR(next + 1); } }
    var hc = (location.hash.match(/^#c(\d+)$/) || [])[1];
    if (hc && cells[hc - 1]) { cells[hc - 1].classList.add('hit'); setTimeout(function () { cells[hc - 1].scrollIntoView({ block: 'center' }); }, 50); }
  }

  /* ---------- Bible library ---------- */
  var lib = $('#blib');
  if (lib) {
    var cards = $$('.bcard', lib), q = $('#bq');
    var tf = lib.getAttribute('data-preset') || 'all', sf = 'all';
    var r2 = read();
    cards.forEach(function (c) {
      var id = c.getAttribute('data-book'), tot = +c.getAttribute('data-total');
      var n = Object.keys(r2).filter(function (k) { return k.indexOf(id + ':') === 0; }).length;
      if (n) { $('[data-prog]', c).style.width = Math.round(n / tot * 100) + '%'; $('[data-progt]', c).textContent = 'قرأت ' + AR(n) + ' من ' + AR(tot); c.classList.add('started'); }
    });
    var norm = function (s) { return String(s).replace(/[ً-ْٰ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^(سفر|انجيل)\s+/, '').trim(); };
    cards.forEach(function (c) { c._q = norm(c.getAttribute('data-q')); });
    function run() {
      var t = norm(q.value), shown = 0;
      cards.forEach(function (c) {
        var ok = (tf === 'all' || c.getAttribute('data-t') === tf) && (sf === 'all' || !$('.badge.b-text', c)) && (!t || c._q.indexOf(t) >= 0);
        c.hidden = !ok; if (ok) shown++;
      });
      $$('[data-group]', lib).forEach(function (g) { g.hidden = !$('.bcard:not([hidden])', g); });
      $$('[data-tb]', lib).forEach(function (b) { b.hidden = !$('.bcard:not([hidden])', b); });
      $('#bnone').hidden = !!shown;
    }
    q.addEventListener('input', run);
    $$('[data-tf]').forEach(function (b) { b.addEventListener('click', function () { tf = b.getAttribute('data-tf'); $$('[data-tf]').forEach(function (o) { o.setAttribute('aria-selected', o === b ? 'true' : 'false'); }); run(); }); });
    $$('[data-sf]').forEach(function (b) { b.addEventListener('click', function () { sf = b.getAttribute('data-sf'); $$('[data-sf]').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); }); run(); }); });
    if (location.hash === '#studied') { var sb0 = $('[data-sf="study"]'); if (sb0) sb0.click(); }
    run();
    var recent = recentList();
    if (recent.length) {
      $('#recent').hidden = false;
      $('#recent-row').innerHTML = recent.slice(0, 6).map(function (x) { return '<a class="rchip" href="' + root + esc(x.href) + '"><b>' + esc(x.t) + '</b><span>' + AR(readIn(x.b[0])) + ' من ' + AR(x.b[3]) + ' أصحاحاً</span></a>'; }).join('');
    }
    var hb = (location.hash.match(/^#b-(.+)$/) || [])[1];
    if (hb) { var el = document.getElementById('b-' + hb); if (el) { el.classList.add('hit'); setTimeout(function () { el.scrollIntoView({ block: 'center' }); }, 60); } }
  }

  /* ---------- home: the devotion CTA continues where you are ---------- */
  var rl = recentList(), cl = $('[data-cont-link]');
  if (cl && rl.length) { cl.href = root + rl[0].href; $('span', cl).textContent = 'تابع: ' + rl[0].t; }

  /* ---------- account dashboard ---------- */
  var dash = $('#dash');
  if (dash) {
    var B = BK;
    var rd = read(), keys = Object.keys(rd);
    var rl2 = recentList(), lst = rl2[0];
    if (lst) {
      var n0 = readIn(lst.b[0]);
      $('[data-dcont]').innerHTML = '<a class="cont2 small" href="' + root + esc(lst.href) + '"><span class="cont2-n"><b>' + AR(lst.n) + '</b><small>الأصحاح</small></span><span class="cont2-tx"><small>آخر ما فتحته</small><b>' + esc(lst.t) + '</b><span class="pbar"><i style="width:' + Math.round(n0 / lst.b[3] * 100) + '%"></i></span><small>' + AR(n0) + ' من ' + AR(lst.b[3]) + ' في ' + esc(lst.b[1]) + '</small></span><span class="cont2-go">تابع</span></a>';
    }
    var pl = {}; try { pl = (JSON.parse(localStorage.getItem('lmg-plans')) || {}).plans || {}; } catch (e) {}
    var pbox = $('[data-dplans]'), pk = Object.keys(pl).filter(function (id) { return window.PLANS && window.PLANS[id]; });
    if (pbox) pbox.innerHTML = pk.length ? pk.map(function (id) { var P = window.PLANS[id], d = (pl[id].done || []).length; return '<a class="prow" href="' + root + 'plans/' + id + '/' + (pl[id].at || 1) + '.html"><span>' + esc(P[0]) + '</span><span class="pbar"><i style="width:' + Math.round(d / P[1] * 100) + '%"></i></span><small>' + AR(d) + ' / ' + AR(P[1]) + '</small></a>'; }).join('') : '<p class="muted">' + pbox.getAttribute('data-empty') + ' <a class="btn-text" href="' + root + 'plans.html">اختر خطة</a></p>';
    var tot = { ot: 0, nt: 0 }, done = { ot: 0, nt: 0 };
    (window.BOOKS || []).forEach(function (b) { tot[b[4]] += b[3]; });
    keys.forEach(function (k) { var b = B[k.split(':')[0]]; if (b) done[b[4]]++; });
    var pct = function (a, b) { return b ? Math.round(a / b * 1000) / 10 : 0; };
    $('[data-dstats]').innerHTML = '<div class="stat3"><div><b>' + AR(keys.length) + '</b><span>أصحاحاً فتحته</span></div><div><b>' + AR(store.get('bm', []).length) + '</b><span>علامة</span></div><div><b>' + AR(store.get('fav', []).length) + '</b><span>مفضلة</span></div></div>' +
      ['ot', 'nt'].map(function (t) { return '<div class="prow"><span>' + (t === 'ot' ? 'العهد القديم' : 'العهد الجديد') + '</span><span class="pbar"><i style="width:' + pct(done[t], tot[t]) + '%"></i></span><small>' + AR(done[t]) + ' / ' + AR(tot[t]) + '</small></div>'; }).join('');
    $$('[data-dlist]').forEach(function (box) {
      var k = box.getAttribute('data-dlist'), list = store.get(k, []);
      if (!list.length) { box.innerHTML = '<p class="muted">' + box.getAttribute('data-empty') + '</p>'; return; }
      box.innerHTML = '<ul class="vlist">' + list.map(function (x, i) { return '<li><a href="' + root + esc(x.href) + '"><b>' + esc(x.label) + '</b><span class="scripture">' + esc(x.text) + '</span></a><button type="button" data-drm="' + k + '" data-i="' + i + '" aria-label="إزالة">×</button></li>'; }).join('') + '</ul>';
    });
    var rec = recentList().slice(0, 15);
    $('[data-dhist]').innerHTML = rec.length ? '<ul class="hlist">' + rec.map(function (x) { return '<li><a href="' + root + esc(x.href) + '"><b>' + esc(x.t) + '</b></a><small>' + esc(x.b[1]) + '</small></li>'; }).join('') + '</ul>' : '<p class="muted">لا يوجد سجل بعد. الأصحاحات التي تفتحها تظهر هنا.</p>';
    var started = (window.BOOKS || []).filter(function (b) { return readIn(b[0]); });
    $('[data-dbooks]').innerHTML = started.length ? started.map(function (b) { var n = readIn(b[0]); return '<a class="prow" href="' + root + 'book/' + b[2] + '.html"><span>' + esc(b[1]) + '</span><span class="pbar"><i style="width:' + Math.round(n / b[3] * 100) + '%"></i></span><small>' + AR(n) + ' / ' + AR(b[3]) + '</small></a>'; }).join('') : '<p class="muted">علّم الأصحاحات كمقروءة من القارئ أو من نهاية القصة، وستظهر نسبة تقدّمك في كل سفر.</p>';
    dash.addEventListener('click', function (e) {
      var b = e.target.closest('[data-drm]'); if (!b) return;
      var k = b.getAttribute('data-drm'), list = store.get(k, []); list.splice(+b.getAttribute('data-i'), 1); store.set(k, list); location.reload();
    });
    var clr = $('[data-dclear]');
    if (clr) clr.addEventListener('click', function () {
      if (!clr.classList.contains('confirm')) { clr.classList.add('confirm'); clr.lastChild.textContent = 'اضغط مرة أخرى للتأكيد: سيُحذف كل التقدّم والعلامات'; return; }
      ['read', 'last', 'recent', 'bm', 'fav'].forEach(function (k) { try { localStorage.removeItem('bs:' + k); } catch (e) {} });
      ['sola.read', 'sola.ovj', 'lmg-plans'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); location.reload();
    });
  }
})();
