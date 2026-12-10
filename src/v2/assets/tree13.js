// v13 family tree (Dec 10): the ribbon (whole line at a glance), name search, and the line of promise lit from Adam
// down to the person you chose. Works with the existing card panel in v3.js (it listens to the same buttons).
(function () {
  var root = document.querySelector('.tr4'); if (!root) return;
  var rows = [].slice.call(root.querySelectorAll('.trw'));
  var norm = function (s) { return String(s).replace(/[ً-ْٰـ]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim(); };
  var nodes = [].slice.call(root.querySelectorAll('[data-node]'));
  var marks = [].slice.call(root.querySelectorAll('[data-go]'));
  var light = function (btn) {
    var row = btn.closest('.trw'), k = rows.indexOf(row);
    rows.forEach(function (r, i) { r.classList.toggle('lit', i <= k); });
    var id = row && row.querySelector('.tq.ln') ? row.querySelector('.tq.ln').getAttribute('data-node') : '';
    marks.forEach(function (m) { var on = m.getAttribute('data-go') === id; m.classList.toggle('on', on); });
    var mi = -1; marks.forEach(function (m, i) { if (m.getAttribute('data-go') === id) mi = i; });
    marks.forEach(function (m, i) { m.classList.toggle('past', mi >= 0 && i < mi); });
  };
  var go = function (btn) {
    if (!btn) return;
    btn.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    btn.click(); btn.classList.remove('flash'); void btn.offsetWidth; btn.classList.add('flash');
  };
  nodes.forEach(function (b) { b.addEventListener('click', function () { light(b); }); });
  marks.forEach(function (m) { m.addEventListener('click', function () { go(root.querySelector('[data-node="' + m.getAttribute('data-go') + '"]')); }); });
  var inp = root.querySelector('.t13-find input');
  if (inp) {
    var find = function () {
      var q = norm(inp.value); if (!q) return;
      var hit = nodes.filter(function (b) { return norm(b.querySelector('b').textContent) === q; })[0] || nodes.filter(function (b) { return norm(b.querySelector('b').textContent).indexOf(q) === 0; })[0] || nodes.filter(function (b) { return norm(b.querySelector('b').textContent).indexOf(q) >= 0; })[0];
      inp.classList.toggle('miss', !hit); if (hit) go(hit);
    };
    inp.addEventListener('change', find);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); find(); } });
  }
  var start = root.querySelector('.tq[aria-pressed="true"]') || root.querySelector('[data-node="abraham"]'); if (start) light(start);
})();
