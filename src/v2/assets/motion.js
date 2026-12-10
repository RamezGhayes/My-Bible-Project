// v13 motion (Dec 2026): calm reveals, counters that count, and verse focus while reading. Works in every browser;
// does nothing when the reader asked for reduced motion, and never hides text if this script fails to run.
(function () {
  var d = document, root = d.documentElement;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('js-motion');
  var rv = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('rv-in'); rv.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  [].forEach.call(d.querySelectorAll('[data-rv], main > section:not(:first-child), .b13-sec'), function (el) {
    var r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('rv-in'); else rv.observe(el);
  });
  // counters: count up once when they come into view (the CSS counter version only ran in Chrome)
  var fmt = function (n) { return String(n).replace(/\d/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'[x]; }); };
  var co = new IntersectionObserver(function (es) { es.forEach(function (e) {
    if (!e.isIntersecting) return; co.unobserve(e.target);
    var el = e.target, to = +getComputedStyle(el).getPropertyValue('--to') || 0, t0 = performance.now();
    el.classList.add('js-count');
    (function step(t) { var k = Math.min(1, (t - t0) / 1600), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = fmt(v); if (k < 1) requestAnimationFrame(step); })(t0);
  }); }, { threshold: 0.4 });
  [].forEach.call(d.querySelectorAll('.b13-count'), function (el) { co.observe(el); });
  // verse focus on chapter pages (wide screens): the verse in the middle of the screen stays bright
  var vs = d.querySelectorAll('.v');
  if (vs.length > 6 && innerWidth >= 900) {
    var on = new Set(), body = d.body;
    var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('vf-on', e.isIntersecting); if (e.isIntersecting) on.add(e.target); else on.delete(e.target); }); body.classList.toggle('vfocus', on.size > 0); }, { rootMargin: '-42% 0px -42% 0px' });
    [].forEach.call(vs, function (v) { vo.observe(v); });
  }
})();
