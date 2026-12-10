// Episodes of «نظرة عامة»: remembers in this browser which episodes you finished (sola.eps),
// marks them on the hub and on the series strip, and points the main button at the next one.
(function () {
  var KEY = 'sola.eps', TOTAL = 74;
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var done = [];
  try { done = JSON.parse(localStorage.getItem(KEY) || '[]').map(Number); } catch (e) {}
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} };
  var paint = function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-ep]'), function (a) {
      a.classList.toggle('rd', done.indexOf(+a.getAttribute('data-ep')) >= 0);
    });
  };
  // episode page: the "finished" button
  var box = document.querySelector('[data-ep-done]');
  if (box) {
    var n = +box.getAttribute('data-ep-done'), btn = box.querySelector('button'), lab = btn.querySelector('span');
    var set = function () { var on = done.indexOf(n) >= 0; btn.classList.toggle('on', on); lab.textContent = on ? 'أنهيت هذا الدرس ✓' : 'أنهيت هذا الدرس'; };
    btn.addEventListener('click', function () {
      var i = done.indexOf(n);
      if (i >= 0) done.splice(i, 1); else done.push(n);
      save(); set(); paint();
    });
    // going on with «التالية» counts as finishing this one
    var nx = document.querySelector('.ep-nav .nx');
    if (nx) nx.addEventListener('click', function () { if (done.indexOf(n) < 0) { done.push(n); save(); } });
    set();
  }
  // hub: progress and the next episode
  var cta = document.querySelector('[data-ep-next]');
  if (cta && done.length) {
    var next = 0;
    for (var k = 1; k <= TOTAL; k++) if (done.indexOf(k) < 0) { next = k; break; }
    cta.setAttribute('href', 'overview/ep-' + (next || 1) + '.html');
    cta.querySelector('[data-ep-next-l]').textContent = next ? 'تابع من الدرس ' + AR(next) : 'أنهيت السلسلة. ابدأ من جديد';
    var pr = document.querySelector('.ovx-prog');
    if (pr) { pr.hidden = false; pr.querySelector('[data-ep-prog]').textContent = AR(done.length) + ' من ' + AR(TOTAL) + ' درساً'; pr.querySelector('i > i').style.width = Math.round(done.length / TOTAL * 100) + '%'; }
  }
  paint();
})();
// lesson page: highlight the part you are reading in the side index
(function () {
  var links = document.querySelectorAll('.ep-map a'); if (!links.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (!e.isIntersecting) return; Array.prototype.forEach.call(links, function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); });
  }, { rootMargin: '-20% 0px -70% 0px' });
  Array.prototype.forEach.call(document.querySelectorAll('.ep-s[id]'), function (s) { io.observe(s); });
})();
// v13 (Dec 10): lesson roadmap, a sticky "you are here" bar, and verse previews on references
(function () {
  var secs = [].slice.call(document.querySelectorAll('.ep-s[id]'));
  var road = [].slice.call(document.querySelectorAll('[data-road]'));
  var here = document.querySelector('.ep-here');
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  if (secs.length && here) {
    var nEl = here.querySelector('.n'), hEl = here.querySelector('.h'), bar = here.querySelector('.p i');
    var tick = function () {
      var y = innerHeight * 0.3, cur = 0;
      secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < y) cur = i; });
      var s = secs[cur], r = s.getBoundingClientRect();
      var inside = Math.min(1, Math.max(0, (y - r.top) / Math.max(1, r.height)));
      var body = document.querySelector('.ep-body').getBoundingClientRect();
      here.classList.toggle('on', body.top < 70 && body.bottom > innerHeight * 0.5);
      nEl.textContent = AR(cur + 1) + ' من ' + AR(secs.length);
      hEl.textContent = s.querySelector('h2').textContent;
      bar.style.width = (((cur + inside) / secs.length) * 100).toFixed(1) + '%';
      road.forEach(function (a, i) { a.classList.toggle('on', i === cur && body.top < 70); a.classList.toggle('past', i < cur && body.top < 70); });
    };
    addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
  }
  // verse preview: tap a reference with a verse to read it here; the link inside the card opens the chapter
  var pop = null;
  var close = function () { if (pop) { pop.remove(); pop = null; } };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.ep-ref[data-vt]');
    if (!a) { if (pop && !pop.contains(e.target)) close(); return; }
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); close();
    pop = document.createElement('div'); pop.className = 'ep-peek'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', a.textContent);
    var h = document.createElement('div'); h.className = 'hd'; var b = document.createElement('b'); b.textContent = a.textContent; var x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'إغلاق'); x.textContent = '×'; x.onclick = close; h.appendChild(b); h.appendChild(x);
    var q = document.createElement('p'); q.textContent = a.getAttribute('data-vt');
    var go = document.createElement('a'); go.href = a.href; go.textContent = 'افتح الأصحاح ←';
    var sm = document.createElement('small'); sm.textContent = 'ترجمة فاندايك';
    pop.appendChild(h); pop.appendChild(q); var ft = document.createElement('div'); ft.className = 'ft'; ft.appendChild(sm); ft.appendChild(go); pop.appendChild(ft);
    document.body.appendChild(pop);
    var r = a.getBoundingClientRect(), w = Math.min(360, innerWidth - 24);
    pop.style.width = w + 'px';
    var left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), innerWidth - w - 12);
    pop.style.left = left + 'px';
    var top = r.bottom + 10 + scrollY; if (r.bottom + pop.offsetHeight + 20 > innerHeight) top = r.top + scrollY - pop.offsetHeight - 10;
    pop.style.top = top + 'px'; x.focus();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
