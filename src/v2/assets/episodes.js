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
