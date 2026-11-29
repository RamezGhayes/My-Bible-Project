// Overview hub (overview.html): marks the steps already read and points the main button at the next one.
// Progress is kept in this browser (sola.ovj = ids of the steps opened; overview pages add to it in ovpage.js).
(function () {
  var D = window.OVJ; if (!D) return;
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var seen = []; try { seen = JSON.parse(localStorage.getItem('sola.ovj') || '[]'); } catch (e) {}
  var ids = D.steps.map(function (s) { return s.id; });
  seen = seen.filter(function (id) { return ids.indexOf(id) >= 0; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-step]'), function (a) { a.classList.toggle('seen', seen.indexOf(a.getAttribute('data-step')) >= 0); });
  if (!seen.length) return;
  var next = D.steps.filter(function (s) { return seen.indexOf(s.id) < 0; })[0];
  var cta = document.querySelector('[data-start]'), lab = document.querySelector('[data-start-l]'), pr = document.querySelector('.ovh-prog');
  if (cta && lab) { cta.setAttribute('href', 'overview/' + (next ? next.id : D.steps[0].id) + '.html'); lab.textContent = next ? 'تابع: ' + next.t : 'أنهيت الرحلة. ابدأ من جديد'; }
  if (pr) { pr.hidden = false; pr.querySelector('[data-prog]').textContent = AR(seen.length) + ' من ' + AR(D.steps.length); var bar = pr.querySelector('i > i'); if (bar) bar.style.width = Math.round(seen.length / D.steps.length * 100) + '%'; }
})();
