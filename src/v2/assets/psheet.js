// v13 shared person sheet (see src/v2/psheet.mjs). Opens a[data-psheet="<id>"] from <template id="pc-<id>">.
(function () {
  var sh = document.getElementById('psheet'); if (!sh) return;
  var nm = sh.querySelector('#psheet-n'), tabs = sh.querySelector('.pmsh-tabs'), box = sh.querySelector('.pmsh-c'), full = sh.querySelector('.pmsh-full');
  var LAB = ['البطاقة', 'من هو', 'قصته والمسيح'], last = null, faces = [];
  var show = function (i) { box.innerHTML = faces[i] || ''; [].forEach.call(tabs.children, function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); }); box.scrollTop = 0; };
  var open = function (a) {
    var tpl = document.getElementById('pc-' + a.getAttribute('data-psheet')); if (!tpl) return false;
    var tmp = document.createElement('div'); tmp.appendChild(tpl.content.cloneNode(true));
    faces = [].map.call(tmp.querySelectorAll('.f'), function (f) { return f.innerHTML; });
    nm.textContent = tpl.getAttribute('data-name'); full.href = a.href; last = a;
    tabs.innerHTML = ''; tabs.hidden = faces.length < 2;
    faces.forEach(function (_, i) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = LAB[i] || String(i + 1); b.onclick = function () { show(i); }; tabs.appendChild(b); });
    show(0); sh.hidden = false; document.documentElement.classList.add('pmsh-on');
    requestAnimationFrame(function () { sh.classList.add('on'); sh.querySelector('.pmsh-x').focus(); });
    return true;
  };
  var close = function () { sh.classList.remove('on'); document.documentElement.classList.remove('pmsh-on'); setTimeout(function () { sh.hidden = true; }, 250); if (last) last.focus(); };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-psheet]');
    if (a && !(e.metaKey || e.ctrlKey || e.shiftKey) && open(a)) { e.preventDefault(); return; }
    if (e.target.closest && e.target.closest('[data-ps-close]')) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sh.hidden) close(); });
  window.SolaSheet = { open: open };
})();
