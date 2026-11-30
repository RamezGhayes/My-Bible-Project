// v5: welcome shown on a first visit only, and the reading mode (Quiet Time / Deep Study) kept in this browser.
(function () {
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };

  var i5 = document.getElementById('intro5');
  if (i5) {
    if (i5.parentNode !== document.body) document.body.appendChild(i5);
    var open = function () { i5.hidden = false; i5.classList.remove('out'); var b = i5.querySelector('.i5go'); if (b) b.focus(); };
    var close = function () { set('sola.intro', '1'); i5.classList.add('out'); setTimeout(function () { i5.hidden = true; }, 450); };
    if (!get('sola.intro')) open();
    i5.addEventListener('click', function (e) { var m = e.target.closest('[data-i5-mode]'); if (m) { try { localStorage.setItem('sola.mode', m.getAttribute('data-i5-mode')); } catch (er) {} document.documentElement.dataset.mode = m.getAttribute('data-i5-mode'); if (window.SolaMode) { var pk = document.querySelectorAll('[data-mode-pick]'); pk.forEach(function (p) { p.setAttribute('aria-checked', p.getAttribute('data-mode-pick') === m.getAttribute('data-i5-mode') ? 'true' : 'false'); }); } close(); var t = document.querySelector(m.getAttribute('data-i5-mode') === 'qt' ? '[data-today-start]:not([hidden]),[data-today-card]:not([hidden])' : '.h3tg'); if (t) setTimeout(function () { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 500); return; } if (e.target.closest('[data-i5-go]')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !i5.hidden) close(); });
    var again = document.querySelector('[data-i5-again]'); if (again) again.addEventListener('click', open);
  }

  // Reading mode: 'qt' (Quiet Time) or 'ds' (Deep Study). Pages read it from <html data-mode>.
  window.SolaMode = {
    get: function () { return get('sola.mode') === 'ds' ? 'ds' : 'qt'; },
    set: function (m) { set('sola.mode', m === 'ds' ? 'ds' : 'qt'); document.documentElement.dataset.mode = m === 'ds' ? 'ds' : 'qt'; }
  };
  document.documentElement.dataset.mode = window.SolaMode.get();

  // Chapters read in this browser: a chapter page marks itself; the book grid shows a tick.
  var readList = function () { try { return JSON.parse(get('sola.read') || '[]'); } catch (e) { return []; } };
  var here = document.querySelector('[data-chapter]');
  if (here) { var r = readList(), k = here.getAttribute('data-chapter'); if (r.indexOf(k) < 0) { r.push(k); set('sola.read', JSON.stringify(r)); } }

  // Book page: two mode cards, and the chapter links follow the mode.
  var picks = document.querySelectorAll('[data-mode-pick]');
  function paint() {
    var m = window.SolaMode.get();
    picks.forEach(function (p) { p.setAttribute('aria-checked', p.getAttribute('data-mode-pick') === m ? 'true' : 'false'); });
    if (window.SolaC5) window.SolaC5.paint();
  }
  if (picks.length) { picks.forEach(function (p) { p.addEventListener('click', function () { window.SolaMode.set(p.getAttribute('data-mode-pick')); paint(); }); }); paint(); }
  var rl = readList();
  var st5 = document.querySelector('[data-start]');
  if (st5) { var all = [].slice.call(document.querySelectorAll('.cr5[data-key], .chg5 a[data-key], .car .cc[data-key]')); var any = all.some(function (a) { return rl.indexOf(a.getAttribute('data-key')) >= 0; }); var nx = all.filter(function (a) { return rl.indexOf(a.getAttribute('data-key')) < 0; })[0]; if (any && nx) { st5.setAttribute('href', nx.getAttribute('href')); st5.firstChild.nodeValue = 'تابع القراءة: الأصحاح ' + AR(nx.getAttribute('data-key').split(':')[1]) + ' '; } }
  document.querySelectorAll('.chg5 a[data-key], .cr5[data-key], .car .cc[data-key]').forEach(function (a) { if (rl.indexOf(a.getAttribute('data-key')) >= 0) { a.classList.add('read');  } });

  // ---------- chapter workspace: section rail + one panel at a time (hash routing) ----------
  // No hash opens the default panel for the mode: the verse-by-verse commentary in Deep Study, the text in Quiet Time.
  var c5 = document.querySelector('[data-c5]');
  if (c5) {
    var canvas = document.getElementById('canvas');
    var views = [].slice.call(c5.querySelectorAll('.c5v'));
    var links = [].slice.call(c5.querySelectorAll('[data-rail]'));
    var OLD = { 'read': 'x-read', 'hub': '', 'study': '', 'study3': '', 'live3': 'x-reflect', 's-sum': 'x-idea', 's-christ': 'x-christ', 's-map': 'x-bg', 's-people': 'x-bg', 's-bg': 'x-bg', 's-word': 'x-comm', 's-hard': 'x-hard', 's-views': 'x-hard', 's-refs': 'x-more', 's-voices': 'x-voices', 's-you': 'x-reflect' };
    var mode = function () { return window.SolaMode.get(); };
    var inMode = function (v) { return (v.getAttribute('data-modes') || 'qt ds').indexOf(mode()) >= 0; };
    var order = function () { return views.filter(inMode); };
    var byId = function (id) { return views.filter(function (v) { return v.id === id; })[0]; };
    var def = function () { var o = order(); return byId(mode() === 'ds' ? 'x-comm' : 'x-read') && inMode(byId(mode() === 'ds' ? 'x-comm' : 'x-read')) ? byId(mode() === 'ds' ? 'x-comm' : 'x-read') : o[0]; };
    var cur = null, first = true, routing = false;
    var barH = function () { var t = document.getElementById('top'), b = c5.querySelector('.c5bar'), r = c5.querySelector('.s-rail'); return (t ? t.offsetHeight : 0) + (b ? b.offsetHeight : 0) + (r && window.matchMedia('(max-width: 959px)').matches ? r.offsetHeight : 0); };
    function show(v, target, quiet) {
      cur = v;
      views.forEach(function (x) { x.hidden = x !== v; });
      links.forEach(function (a) { if (a.getAttribute('data-rail') === v.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      var o = order(), i = o.indexOf(v), nx = v.querySelector('[data-c5next]');
      if (nx) { var n2 = o[i + 1]; if (n2) { nx.textContent = 'القسم التالي: ' + n2.getAttribute('data-t') + ' ←'; nx.setAttribute('href', '#' + n2.id); } else { nx.textContent = ''; nx.removeAttribute('href'); } }
      // keep the active rail item visible in the mobile strip
      var on = links.filter(function (a) { return a.getAttribute('aria-current') === 'true'; })[0];
      if (on && window.matchMedia('(max-width: 959px)').matches) on.scrollIntoView({ block: 'nearest', inline: 'center' });
      if (target) { target.classList.add('hl'); setTimeout(function () { window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - barH() - 16); }, 60); }
      else if (!quiet) {
        var top = canvas.getBoundingClientRect().top + window.scrollY - barH() - 12;
        if (window.scrollY > top) window.scrollTo(0, top);
        v.focus({ preventScroll: true });
      }
    }
    function route() {
      var h = decodeURIComponent(location.hash.slice(1));
      if (OLD.hasOwnProperty(h)) { h = OLD[h]; history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); }
      var quiet = first; first = false;
      if (!h) { show(def(), null, quiet); return; }
      if (/^p-/.test(h)) return; // person card overlay
      var el = document.getElementById(h);
      if (!el) { if (!cur) show(def(), null, true); return; }
      var v = el.classList.contains('c5v') ? el : el.closest('.c5v');
      if (!v) { if (!cur) show(def(), null, true); return; }
      if (!inMode(v)) { routing = true; window.SolaMode.set('ds'); paint(); routing = false; }
      [].slice.call(c5.querySelectorAll('.hl')).forEach(function (x) { x.classList.remove('hl'); });
      show(v, v === el ? null : el);
    }
    window.addEventListener('hashchange', route);
    window.SolaC5 = { paint: function () {
      if (routing) return;
      // a chosen panel stays when the mode allows it; otherwise (or with no chosen panel) open the mode's default
      if (cur && inMode(cur) && location.hash) return show(cur, null, true);
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      show(def(), null, true);
    } };
    var goDs = c5.querySelector('[data-go-ds]');
    if (goDs) goDs.addEventListener('click', function () { window.SolaMode.set('ds'); paint(); });
    route();
    // notes, kept in this browser only; a small label lets the notes drawer list them on any page
    var ta = c5.querySelector('[data-note]');
    if (ta) {
      var nk = 'sola.note.' + ta.getAttribute('data-note'), st = c5.querySelector('[data-note-state]'), tm;
      var here = c5.querySelector('[data-c5back]');
      ta.value = get(nk) || '';
      ta.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () {
        set(nk, ta.value);
        set('sola.notemeta.' + ta.getAttribute('data-note'), JSON.stringify({ t: here ? here.getAttribute('data-here') : '', h: location.pathname }));
        st.textContent = ta.value ? 'حُفظت ملاحظاتك على هذا الجهاز.' : '';
        document.dispatchEvent(new CustomEvent('sola:notes'));
      }, 400); });
    }
  }

  // commentator tabs under deep-study verses
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-vt]'); if (!t) return;
    var box = t.closest('.vx5');
    box.querySelectorAll('[data-vt]').forEach(function (b) { b.setAttribute('aria-selected', b === t ? 'true' : 'false'); });
    box.querySelectorAll('.vx5p').forEach(function (p) { p.hidden = p.id !== t.getAttribute('data-vt'); });
  });
})();

/* v7: "back" always takes you to the page you came from on this site (not a fixed page), so you never lose your place.
   When you arrived from somewhere else (a search engine, a shared link), the link keeps its normal target. */
(function () {
  var ref = document.referrer, same = false;
  try { same = !!ref && new URL(ref).origin === location.origin && ref.split('#')[0] !== location.href.split('#')[0]; } catch (e) {}
  if (!same || history.length < 2) return;
  var SEL = 'a.back5, a.ob-back, header.sh > a.b:first-child';
  var path = function (u) { try { return new URL(u, location.href).pathname.replace(/index\.html$/, ''); } catch (e) { return ''; } };
  Array.prototype.forEach.call(document.querySelectorAll(SEL), function (a) {
    var h = a.getAttribute('href') || '';
    if (!h || h.charAt(0) === '#' || a.hasAttribute('data-c5back')) return;
    a.setAttribute('data-hback', '');
    // the link names a page; if you came from a different one, call it simply "رجوع"
    if (path(h) !== path(ref) && /العودة إلى/.test(a.textContent)) {
      var arw = a.querySelector('.arw'); a.textContent = ''; if (arw) { a.appendChild(arw); a.appendChild(document.createTextNode(' ')); }
      a.appendChild(document.createTextNode('رجوع'));
    }
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-hback]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); history.back();
  });
})();
