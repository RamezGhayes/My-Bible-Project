// sola.js: reading themes, font size, and the local notes drawer (design manual §3.6, §4.7, §5.16).
// Everything stays in this browser. Storage can be blocked, so every access is wrapped.
(function () {
  var d = document.documentElement;
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'[x]; }); };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var toast = function (t) { var el = document.getElementById('toast'); if (!el) return; el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('on'); }, 2600); };

  // ---------- reading theme (pages built on the new tokens) ----------
  var THEME_BG = { paper: '#FAF7F2', light: '#F8F9FB', night: '#111318', contrast: '#000000' };
  var swatches = [].slice.call(document.querySelectorAll('[data-set-theme]'));
  function applyTheme(t) {
    if (!THEME_BG[t]) t = 'paper';
    if (t === 'paper') d.removeAttribute('data-theme'); else d.setAttribute('data-theme', t);
    swatches.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-set-theme') === t ? 'true' : 'false'); });
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta && d.hasAttribute('data-themable')) meta.setAttribute('content', THEME_BG[t]);
  }
  if (d.hasAttribute('data-themable')) {
    applyTheme(get('sola:v1:theme') || 'paper');
    swatches.forEach(function (b) { b.addEventListener('click', function () { var t = b.getAttribute('data-set-theme'); set('sola:v1:theme', t); applyTheme(t); }); });
  }

  // ---------- font size: five steps, Scripture and study text only ----------
  var STEPS = ['0.9', '1', '1.1', '1.2', '1.3'];
  var szBtns = [].slice.call(document.querySelectorAll('[data-sz]'));
  function applyScale(k) {
    d.style.setProperty('--scale', k);
    var i = STEPS.indexOf(k);
    szBtns.forEach(function (b) { var up = +b.getAttribute('data-sz') > 0; b.setAttribute('aria-disabled', (up ? i === STEPS.length - 1 : i === 0) ? 'true' : 'false'); });
  }
  if (szBtns.length) {
    var cur = STEPS.indexOf(get('sola:v1:scale') || '1'); if (cur < 0) cur = 1;
    applyScale(STEPS[cur]);
    szBtns.forEach(function (b) { b.addEventListener('click', function () {
      var n = Math.max(0, Math.min(STEPS.length - 1, cur + (+b.getAttribute('data-sz'))));
      if (n === cur) return;
      cur = n; set('sola:v1:scale', STEPS[cur]); applyScale(STEPS[cur]);
      toast('حجم الخط ' + AR(Math.round(+STEPS[cur] * 100)) + '٪');
    }); });
  }
  // close the compact display menu after a pick or an outside tap
  var dd = document.querySelector('.s-dd');
  if (dd) document.addEventListener('click', function (e) { if (dd.open && !dd.contains(e.target)) dd.open = false; });

  // ---------- notes drawer ----------
  var drawer = document.getElementById('notesDrawer');
  var dot = document.querySelector('[data-has-notes]');
  function notes() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('sola.note.') === 0) {
          var v = localStorage.getItem(k); if (!v || !v.trim()) continue;
          var id = k.slice('sola.note.'.length), meta = {};
          try { meta = JSON.parse(localStorage.getItem('sola.notemeta.' + id) || '{}'); } catch (e) {}
          out.push({ id: id, text: v, t: meta.t || id.replace(':', ' '), h: meta.h || '' });
        }
      }
    } catch (e) {}
    return out.sort(function (a, b) { return a.t < b.t ? -1 : 1; });
  }
  function paintDot() { if (dot) dot.hidden = !notes().length; }
  paintDot();
  document.addEventListener('sola:notes', paintDot);
  function render() {
    var list = drawer.querySelector('[data-notes-list]'), empty = drawer.querySelector('[data-notes-empty]');
    var ns = notes();
    list.textContent = '';
    ns.forEach(function (n) {
      var li = document.createElement('li');
      var h = document.createElement(n.h ? 'a' : 'b'); if (n.h) h.href = n.h + '#x-reflect'; h.textContent = n.t;
      var p = document.createElement('p'); p.dir = 'auto'; p.textContent = n.text.length > 220 ? n.text.slice(0, 220).replace(/\s+\S*$/, '') + '...' : n.text;
      li.appendChild(h); li.appendChild(p); list.appendChild(li);
    });
    empty.hidden = !!ns.length;
    drawer.querySelector('[data-notes-export]').hidden = !ns.length;
  }
  var opener = null;
  if (drawer && drawer.showModal) {
    document.addEventListener('click', function (e) {
      var o = e.target.closest('[data-notes-open]');
      if (o) { opener = o; render(); drawer.showModal(); return; }
      if (e.target.closest('[data-notes-close]') || e.target === drawer) drawer.close();
    });
    drawer.addEventListener('close', function () { if (opener) opener.focus(); });
    drawer.querySelector('[data-notes-export]').addEventListener('click', function () {
      var txt = notes().map(function (n) { return n.t + '\n' + n.text; }).join('\n\n----------\n\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['﻿' + txt], { type: 'text/plain;charset=utf-8' }));
      a.download = 'ملاحظاتي-لمجد-الله.txt'; document.body.appendChild(a); a.click(); a.remove();
    });
  } else {
    // very old browsers: no <dialog>; hide the button rather than leave a dead control
    [].forEach.call(document.querySelectorAll('[data-notes-open]'), function (b) { b.hidden = true; });
  }
})();
