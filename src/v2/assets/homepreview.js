/* Homepage concepts A, B, C: reading progress and plans from this browser (sola.read, lmg-plans), verse of the day, tabs. */
(function () {
  'use strict';
  var $ = function (s, e) { return (e || document).querySelector(s); };
  var $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var AR = function (x) { return String(x).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var get = function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  var HP = window.HP || { kv: [], books: {}, plans: {} };
  var root = document.body.getAttribute('data-root') || '';
  var read = get('sola.read', []); if (!Array.isArray(read)) read = [];
  var prog = get('lmg-plans', { plans: {} }) || { plans: {} };
  var plans = prog.plans || {};
  var days = function (n) { return AR(n) + (n > 10 ? ' يوماً' : ' أيام'); };

  // greeting
  var g = $('[data-greet]'); if (g) { var h = new Date().getHours(); g.textContent = h < 12 ? 'صباح الخير' : h < 18 ? 'نهارك سعيد' : 'مساء الخير'; }

  // today's date (concept C)
  var td = $('[data-today]');
  if (td) { try { td.textContent = new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) {} }

  // verse of the day: one key verse from the reading plans, chosen by the day of the year
  if (HP.kv.length && $('[data-kv]')) {
    var now = new Date(), start = new Date(now.getFullYear(), 0, 0), doy = Math.floor((now - start) / 864e5);
    var k = HP.kv[doy % HP.kv.length];
    $('[data-kv-t]').textContent = k.t; $('[data-kv-l]').textContent = k.l;
    var a = $('[data-kv-a]'); a.href = root + k.h; a.lastChild && (a.childNodes[1].textContent = ' · اقرأ ' + k.c + ' ');
  }

  // continue reading (concept B) and reading progress (concept C)
  var last = read[read.length - 1];
  var cb = $('[data-cont-body]');
  if (last && HP.books[last.split(':')[0]]) {
    var p = last.split(':'), B = HP.books[p[0]];
    var inBook = read.filter(function (x) { return x.indexOf(p[0] + ':') === 0; }).length;
    if (cb) cb.innerHTML = '<a class="b-cont-a" href="' + root + 'book/' + B[1] + '/' + p[1] + '.html"><span class="b-cont-n">' + AR(p[1]) + '</span><span><b>' + esc(B[0]) + ' ' + AR(p[1]) + '</b><small>' + AR(inBook) + ' من ' + AR(B[2]) + ' أصحاحاً فتحتها في هذا السفر</small><span class="m-bar"><i style="width:' + Math.round(inBook / B[2] * 100) + '%"></i></span></span></a>';
  }
  var pr = $('[data-progress]');
  if (pr && read.length) { pr.hidden = false; $('[data-progress-bar]').style.width = Math.max(2, Math.round(read.length / 1189 * 100)) + '%'; $('[data-progress-t]').textContent = 'فتحت ' + AR(read.length) + ' من ١١٨٩ أصحاحاً'; }

  // plan cards: progress from lmg-plans
  $$('[data-plan]').forEach(function (c) {
    var id = c.getAttribute('data-plan'), n = +c.getAttribute('data-days'), s = plans[id];
    if (!s) return;
    var d = (s.done || []).length;
    var bar = $('[data-plan-bar]', c); if (bar) bar.style.width = Math.round(d / n * 100) + '%';
    var st = $('[data-plan-state]', c); if (st) st.textContent = d >= n ? 'أكملتها' : 'اليوم ' + AR(s.at || 1) + ' من ' + AR(n);
    c.classList.add('on');
  });
  // the active plan (concept B card, concept C "today")
  var active = prog.active && plans[prog.active] && HP.plans[prog.active] ? prog.active : null;
  if (active) {
    var P = HP.plans[active], s2 = plans[active], at = s2.at || 1, done = (s2.done || []).length;
    var ap = $('[data-active-plan]');
    if (ap) {
      $('[data-ap-t]', ap).textContent = P[0]; $('[data-ap-s]', ap).textContent = 'اليوم ' + AR(at) + ' من ' + days(P[1]);
      $('[data-ap-bar]', ap).style.width = Math.round(done / P[1] * 100) + '%';
      $('[data-ap-n]', ap).textContent = AR(done) + ' من ' + AR(P[1]) + ' مكتملة';
      var go = $('[data-ap-go]', ap); go.href = root + 'plans/' + active + '/' + at + '.html'; go.textContent = 'تابع اليوم ' + AR(at);
    }
    var tsub = $('[data-today-sub]'); if (tsub) tsub.textContent = P[0] + ' · اليوم ' + AR(at) + ' من ' + AR(P[1]);
    // today's chapter in the active plan: the excerpt on the page belongs to the default plan, so it is replaced
    var dref = (P[2] || [])[at - 1], dp = dref ? dref.split('.') : null, DB = dp && HP.books[dp[0]];
    if (DB) {
      var eb = $('[data-today-eb]'); if (eb) eb.textContent = DB[0] + ' ' + AR(dp[1]) + ' · ' + P[0] + '، اليوم ' + AR(at);
      $$('[data-today-x]').forEach(function (x) { x.hidden = true; });
      var tch = $('[data-today-ch]'); if (tch) tch.href = root + 'book/' + DB[1] + '/' + dp[1] + '.html';
    }
    var tgo = $('[data-today-go]'); if (tgo) { tgo.href = root + 'plans/' + active + '/' + at + '.html'; $('span', tgo).textContent = 'تابع خطتك: اليوم ' + AR(at); }
  }

  // tabs (concept B): click and arrow keys (RTL: ArrowLeft moves forward)
  $$('.m-tabs').forEach(function (bar) {
    var tabs = $$('[role=tab]', bar);
    var pick = function (t, focus) {
      tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1; var pnl = document.getElementById(x.getAttribute('aria-controls')); if (pnl) pnl.hidden = !on; });
      if (focus) t.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pick(t); });
      t.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowLeft' ? i + 1 : e.key === 'ArrowRight' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
        if (j === null) return; e.preventDefault(); pick(tabs[(j + tabs.length) % tabs.length], true);
      });
    });
  });
})();
