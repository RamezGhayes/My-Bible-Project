// v13 «شبكة الشخصيات» (src/v2/network.mjs). Constellation of the most connected people; choose one to see their
// whole circle (family close, shared chapters around), then a link to see what brought the two together.
// History: each person you open is a step, so the browser's Back button goes back through them.
(function () {
  var root = document.getElementById('nw'), raw = document.getElementById('nwdata'); if (!root || !raw) return;
  var D = JSON.parse(raw.textContent), u = root.getAttribute('data-u') || '';
  var NS = 'http://www.w3.org/2000/svg', svg = root.querySelector('.nw-svg'), gE = root.querySelector('.nw-e'), gN = root.querySelector('.nw-n');
  var side = root.querySelector('.nw-side'), tip = root.querySelector('.nw-tip'), home = root.querySelector('[data-home]');
  var W = D.L.W, H = D.L.H, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var N = D.n.map(function (x, i) { return { i: i, id: x[0], n: x[1], nt: x[2], c: x[3], img: x[4], h: x[5], pr: x[6], role: x[7], adj: [] }; });
  D.e.forEach(function (e, k) { N[e[0]].adj.push(k); N[e[1]].adj.push(k); });
  var byId = {}; N.forEach(function (x) { byId[x.id] = x; });
  var kind = 'all', cur = null, els = {}, uid = 0;
  var el = function (t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  var h = function (t, cls, txt) { var e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  var other = function (k, i) { var e = D.e[k]; return e[0] === i ? e[1] : e[0]; };
  var ok = function (e) { return kind === 'all' || (kind === 'fam' ? !!e[3] : e[2].length > 0); };
  var rad = function (x) { return Math.max(5, Math.min(26, 4 + Math.sqrt(x.c) * 2.2)); };
  var chWord = function (n) { return n === 1 ? 'أصحاح واحد' : n === 2 ? 'أصحاحان' : n <= 10 ? AR(n) + ' أصحاحات' : AR(n) + ' أصحاحاً'; };
  // one node = a <g> placed with a CSS transform, so moving between views animates
  var node = function (x) {
    if (els[x.i]) return els[x.i];
    var g = el('g', { class: 'nd' + (x.nt ? ' nt' : ' ot') + (x.img ? ' im' : '') + (x.id === 't:jesus' ? ' xc' : ''), tabindex: '0', role: 'button', 'aria-label': x.n });
    var r = rad(x); g._r = r;
    el('circle', { class: 'bg', r: r }, g);
    if (x.img) { var id = 'nwc' + (uid++); var cp = el('clipPath', { id: id }, g); el('circle', { r: r - 1.5 }, cp); var im = el('image', { href: u + x.img, x: -r, y: -r, width: r * 2, height: r * 2, 'clip-path': 'url(#' + id + ')', preserveAspectRatio: 'xMidYMid slice' }, g); im.setAttribute('loading', 'lazy'); }
    else el('text', { class: 'mo', 'text-anchor': 'middle', dy: '.35em' }, g).textContent = [...x.n.replace(/^ال/, '')][0];
    var lb = el('text', { class: 'lb', 'text-anchor': 'middle', y: r + 13 }, g); lb.textContent = x.n;
    g.addEventListener('mouseenter', function () { hover(x.i); });
    g.addEventListener('mouseleave', function () { hover(-1); });
    g.addEventListener('click', function () { if (cur && cur.i === x.i) return; go(x.i, true); });
    g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(x.i, true); } });
    els[x.i] = g; return g;
  };
  var place = function (g, x, y, s) { g.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + (s || 1) + ')'; g._x = x; g._y = y; };
  var shownE = [];
  var line = function (a, b, cls, w) { var l = el('line', { class: cls, x1: a[0], y1: a[1], x2: b[0], y2: b[1], 'stroke-width': w }, gE); return l; };
  // ---------- overview ----------
  function overview() {
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    cur = null; home.hidden = true; root.classList.remove('ego'); gE.innerHTML = ''; shownE = [];
    var on = {};
    D.L.pick.forEach(function (i, k) { on[i] = 1; var g = node(N[i]); g.classList.remove('ctr', 'fam', 'tog', 'dim', 'hl'); if (!g.parentNode) gN.appendChild(g); place(g, D.L.P[k][0], D.L.P[k][1], 1); g.style.opacity = 1; g.classList.toggle('big', N[i].c >= 12); });
    Object.keys(els).forEach(function (i) { if (!on[i]) { els[i].style.opacity = 0; els[i].classList.add('gone'); } else els[i].classList.remove('gone'); });
    var pos = {}; D.L.pick.forEach(function (i, k) { pos[i] = D.L.P[k]; });
    D.L.E.forEach(function (e) {
      var a = D.L.pick[e[0]], b = D.L.pick[e[1]], k = N[a].adj.filter(function (q) { return other(q, a) === b; })[0], E = D.e[k]; if (!E || !ok(E)) return;
      var l = line(pos[a], pos[b], E[3] ? 'fam' : 'tog', E[3] ? 2.2 : Math.min(3, 0.6 + E[2].length * 0.25)); l._a = a; l._b = b; shownE.push(l);
    });
    tip.hidden = false; showEmpty();
  }
  function hover(i) {
    if (i < 0) { root.classList.remove('hov'); [].forEach.call(gN.children, function (g) { g.classList.remove('hl'); }); shownE.forEach(function (l) { l.classList.remove('hl'); }); return; }
    root.classList.add('hov'); var nb = { }; nb[i] = 1;
    shownE.forEach(function (l) { var on = l._a === i || l._b === i; l.classList.toggle('hl', on); if (on) { nb[l._a] = 1; nb[l._b] = 1; } });
    Object.keys(els).forEach(function (k) { els[k].classList.toggle('hl', !!nb[k]); });
  }
  // ---------- one person's circle ----------
  function go(i, push) {
    var x = N[i]; cur = x; home.hidden = false; root.classList.add('ego'); tip.hidden = true; hover(-1);
    if (push) try { history.pushState({ nw: x.id }, '', '#' + encodeURIComponent(x.id)); } catch (e) {}
    var ks = x.adj.filter(function (k) { return ok(D.e[k]); });
    var fam = ks.filter(function (k) { return D.e[k][3]; }), tog = ks.filter(function (k) { return !D.e[k][3]; }).sort(function (a, b) { return D.e[b][2].length - D.e[a][2].length; });
    var ring2 = tog.slice(0, Math.max(0, 30 - fam.length));
    gE.innerHTML = ''; shownE = [];
    var keep = {}; keep[i] = 1;
    var C = [W / 2, H / 2], narrow = svg.getBoundingClientRect().width < 700, XF = narrow ? 1 : 1.45;
    svg.setAttribute('viewBox', narrow ? (W / 2 - 330) + ' ' + (H / 2 - 330) + ' 660 660' : '0 0 ' + W + ' ' + H);
    var g0 = node(x); if (!g0.parentNode) gN.appendChild(g0); g0.classList.add('ctr'); g0.classList.remove('gone', 'dim'); g0.style.opacity = 1; place(g0, C[0], C[1], 2.2);
    var ring = function (list, R, cls, a0) {
      list.forEach(function (k, j) {
        var o = other(k, i), g = node(N[o]); keep[o] = 1; if (!g.parentNode) gN.appendChild(g);
        var a = a0 + (j / Math.max(1, list.length)) * Math.PI * 2, p = [C[0] + Math.cos(a) * R * XF, C[1] + Math.sin(a) * R];
        if (g._x == null) place(g, C[0], C[1], 0.3);
        g.classList.remove('ctr', 'gone', 'dim'); g.classList.add(cls); g.style.opacity = 1;
        requestAnimationFrame(function () { place(g, p[0], p[1], 1); });
        var E = D.e[k], l = line(C, p, cls, cls === 'fam' ? 3 : Math.min(5, 0.8 + E[2].length * 0.5)); l._k = k; l._a = i; l._b = o;
        l.addEventListener('click', function () { pair(k); }); shownE.push(l);
        g._k = k;
      });
    };
    ring(fam, 125, 'fam', -Math.PI / 2);
    ring(ring2, narrow ? (fam.length ? 270 : 230) : (fam.length ? 240 : 190), 'tog', -Math.PI / 2 + 0.2);
    Object.keys(els).forEach(function (k) { if (!keep[k]) { els[k].style.opacity = 0; els[k].classList.add('gone'); } else els[k].classList.remove('fam', 'tog'); });
    fam.forEach(function (k) { els[other(k, i)].classList.add('fam'); }); ring2.forEach(function (k) { els[other(k, i)].classList.add('tog'); });
    gN.appendChild(g0);
    panel(x, fam, tog);
  }
  // ---------- side panel ----------
  function showEmpty() { side.innerHTML = ''; var d = h('div', 'nw-empty'); d.appendChild(h('b', '', 'كيف تقرأ الشبكة؟')); d.appendChild(h('p', '', 'الدوائر أشخاص، وحجم الدائرة بعدد الأصحاحات التي يظهر فيها. الخط الذهبي صلة عائلية، والخط الرفيع حدث جمع الاثنين في أصحاح واحد. اختر شخصاً من الشبكة أو من البحث.')); var t = h('div', 'nw-top'); d.appendChild(h('small', '', 'الأكثر ارتباطاً')); N.slice().sort(function (a, b) { return b.adj.length - a.adj.length; }).slice(0, 12).forEach(function (y) { var b = h('button', 'nw-chip', y.n); b.type = 'button'; b.onclick = function () { go(y.i, true); }; t.appendChild(b); }); d.appendChild(t); side.appendChild(d); }
  function head(x) {
    var d = h('div', 'nw-ph');
    if (x.img) { var im = h('img'); im.src = u + x.img; im.alt = ''; d.appendChild(im); } else d.appendChild(h('span', 'mo', [...x.n.replace(/^ال/, '')][0]));
    var t = h('div'); t.appendChild(h('b', '', x.n)); if (x.role) t.appendChild(h('small', '', x.role)); else if (x.c) t.appendChild(h('small', '', 'يظهر في ' + chWord(x.c) + ' مدروسة'));
    d.appendChild(t); return d;
  }
  function panel(x, fam, tog) {
    side.innerHTML = ''; side.appendChild(head(x));
    var acts = h('div', 'nw-acts'); var a = h('a', '', x.id.indexOf('t:') === 0 ? 'افتحه في شجرة العائلة' : 'صفحة الشخصية'); a.href = u + x.h; acts.appendChild(a); side.appendChild(acts);
    if (fam.length) { side.appendChild(h('h3', '', 'العائلة')); var ul = h('div', 'nw-list'); fam.forEach(function (k) { ul.appendChild(rowBtn(k, x, true)); }); side.appendChild(ul); }
    if (tog.length) { side.appendChild(h('h3', '', 'ظهرا معاً في الأصحاحات (' + AR(tog.length) + ')')); var ul2 = h('div', 'nw-list'); tog.forEach(function (k) { ul2.appendChild(rowBtn(k, x, false)); }); side.appendChild(ul2); }
    if (!fam.length && !tog.length) side.appendChild(h('p', 'nw-none', 'لا صلات من هذا النوع. جرّب «كل الصلات».'));
  }
  function famText(f) { return f[0] === 0 ? 'في نسب المسيح: ' + f[1] + '، ثم ' + f[2] : f[1] + ': ' + f[5] + ' ' + f[2]; }
  function rowBtn(k, x, isFam) {
    var E = D.e[k], o = N[other(k, x.i)], b = h('button', 'nw-row'); b.type = 'button';
    b.appendChild(h('b', '', o.n)); b.appendChild(h('small', '', isFam ? famText(E[3]) : chWord(E[2].length)));
    if (!isFam && E[2].length) { var bar = h('i'); bar.style.width = Math.min(100, 12 + E[2].length * 9) + '%'; b.appendChild(bar); }
    b.onclick = function () { pair(k); }; b.onmouseenter = function () { var g = els[o.i]; if (g) g.classList.add('hl'); }; b.onmouseleave = function () { var g = els[o.i]; if (g) g.classList.remove('hl'); };
    return b;
  }
  var cache = {};
  var load = function (id) { if (cache[id]) return cache[id]; cache[id] = fetch(u + 'assets/net/' + encodeURIComponent(id) + '.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }); return cache[id]; };
  function pair(k) {
    var E = D.e[k], a = N[E[0]], b = N[E[1]];
    shownE.forEach(function (l) { l.classList.toggle('sel', l._k === k); });
    side.innerHTML = '';
    var back = h('button', 'nw-back', '→ رجوع إلى ' + cur.n); back.type = 'button'; back.onclick = function () { go(cur.i, false); }; side.appendChild(back);
    var duo = h('div', 'nw-duo'); duo.appendChild(head(a)); duo.appendChild(h('span', 'and', '+')); duo.appendChild(head(b)); side.appendChild(duo);
    if (E[3]) { var f = h('div', 'nw-fam'); f.appendChild(h('small', '', 'من شجرة العائلة')); f.appendChild(h('p', '', famText(E[3]))); var r = h('a', '', E[3][4]); r.href = u + E[3][3]; f.appendChild(r); side.appendChild(f); }
    if (E[2].length) {
      side.appendChild(h('h3', '', 'ماذا جمع بينهما؟ ' + chWord(E[2].length)));
      var box = h('div', 'nw-evs'); side.appendChild(box); box.appendChild(h('p', 'nw-load', 'يُحمّل…'));
      Promise.all([load(a.id), load(b.id)]).then(function (m) {
        box.innerHTML = '';
        E[2].forEach(function (c) {
          var ch = D.c[c], card = h('div', 'nw-ev'), t = h('a', 'ttl', ch[2] + ' ' + AR(ch[1])); t.href = u + 'book/' + ch[0] + '/' + ch[1] + '.html'; card.appendChild(t);
          [[a, m[0]], [b, m[1]]].forEach(function (p) { var s = p[1][c]; if (s) { var q = h('p'); q.appendChild(h('b', '', p[0].n + ': ')); q.appendChild(document.createTextNode(s)); card.appendChild(q); } });
          box.appendChild(card);
        });
      });
    }
  }
  // ---------- controls ----------
  [].forEach.call(root.querySelectorAll('[data-kind]'), function (b) { b.addEventListener('click', function () { kind = b.getAttribute('data-kind'); [].forEach.call(root.querySelectorAll('[data-kind]'), function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); }); if (cur) go(cur.i, false); else overview(); }); });
  home.addEventListener('click', function () { try { history.pushState({}, '', location.pathname); } catch (e) {} overview(); });
  var q = root.querySelector('.nw-q input'), norm = function (s) { return String(s).replace(/[ً-ْٰـ]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim(); };
  var find = function () { var v = norm(q.value); if (!v) return; var hit = N.filter(function (x) { return norm(x.n) === v; })[0] || N.filter(function (x) { return norm(x.n).indexOf(v) === 0; })[0] || N.filter(function (x) { return norm(x.n).indexOf(v) >= 0; })[0]; q.classList.toggle('miss', !hit); if (hit) { go(hit.i, true); root.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); } };
  q.addEventListener('change', find); q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); find(); } });
  var fromHash = function () { var id = decodeURIComponent(location.hash.slice(1)); if (id && byId[id]) go(byId[id].i, false); else overview(); };
  addEventListener('popstate', fromHash);
  fromHash();
})();
