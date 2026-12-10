// v13 «أطلس الشخصيات» (src/v2/atlas.mjs). One huge map you move like a map: drag, pinch, wheel or + and −.
// People keep the same size on screen while the map zooms; more names show as you come closer (three levels).
// Tap a person: the map flies to them, their links light up with a sentence on each, and the panel tells who they are,
// the main events of their life and where to read. Each person you open is a step, so Back goes back through them.
(function () {
  var root = document.getElementById('at'), raw = document.getElementById('atdata'); if (!root || !raw) return;
  var D = JSON.parse(raw.textContent), u = root.getAttribute('data-u') || '';
  var stage = root.querySelector('.at-stage'), world = root.querySelector('.at-world'), svg = root.querySelector('.at-lines');
  var nodesEl = root.querySelector('.at-nodes'), pillsEl = root.querySelector('.at-pills'), bands = root.querySelector('.at-bands'), heads = root.querySelector('.at-heads');
  var panel = root.querySelector('.at-panel'), zl = root.querySelector('.at-zl'), lv = root.querySelector('.at-lv'), mini = root.querySelector('.at-mini svg');
  var q = root.querySelector('.at-q input'), hitsEl = root.querySelector('.at-hits');
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var h = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var KIND = { f: 'العائلة', m: 'زواج', t: 'معلّم وتلميذ', c: 'مواجهة', e: 'حدث جمعهما', g: 'في أصحاح واحد' };
  var N = D.n.map(function (x, i) { return { i: i, id: x[0], n: x[1], era: x[2], tier: x[3], x: x[4], y: x[5], img: x[6], href: x[7], role: x[8], c: x[9] || 0, adj: [] }; });
  var byId = {}; N.forEach(function (p) { byId[p.id] = p; });
  D.l.forEach(function (l, k) { N[l[0]].adj.push(k); N[l[1]].adj.push(k); });
  var on = { f: 1, m: 1, t: 1, c: 1, e: 1, g: 0 }, sel = null, edge = -1;
  var z = 1, tx = 0, ty = 0, W = D.W, H = D.H;
  // ---------- draw once ----------
  svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  world.style.width = W + 'px'; world.style.height = H + 'px';
  D.eras.forEach(function (e, i) { var b = h('div', 'at-band' + (i % 2 ? ' alt' : '')); b.style.left = e[2] + 'px'; b.style.width = e[3] + 'px'; bands.appendChild(b); var t = h('div', 'at-head'); t.appendChild(h('b', '', e[0])); t.appendChild(h('small', '', AR(e[1]) + ' · ' + AR(e[4]) + ' شخصية')); heads.appendChild(t); });
  var lines = D.l.map(function (l, k) { var a = N[l[0]], b = N[l[1]], el = document.createElementNS(NS, 'line'); el.setAttribute('x1', a.x); el.setAttribute('y1', a.y); el.setAttribute('x2', b.x); el.setAttribute('y2', b.y); el.setAttribute('class', 'k-' + l[2]); svg.appendChild(el); return el; });
  var els = N.map(function (p) {
    var b = h('button', 'at-n t' + p.tier + (p.era >= 7 ? ' nt' : ' ot') + (p.id === 't:jesus' ? ' xc' : '')); b.type = 'button'; b.style.left = p.x + 'px'; b.style.top = p.y + 'px';
    b.setAttribute('aria-label', p.n); b.dataset.i = p.i;
    var d = h('span', 'd'); if (p.img && p.tier <= 2) { var im = h('img'); im.alt = ''; im.loading = 'lazy'; im.dataset.src = u + p.img; d.appendChild(im); } else d.textContent = p.id === 't:jesus' ? '✦' : p.n.replace(/^ال/, '').charAt(0);
    b.appendChild(d); b.appendChild(h('span', 'l', p.n)); nodesEl.appendChild(b); return b;
  });
  // ---------- view ----------
  var size = function () { var r = stage.getBoundingClientRect(); return { w: r.width, h: r.height }; };
  var fitZ = function () { var s = size(); return Math.min(s.w / (W + 40), s.h / (H + 20)); };
  var level = function () { return z < 0.42 ? 0 : z < 0.85 ? 1 : 2; };
  var imgsOn = false;
  function apply() {
    world.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + z + ')';
    world.style.setProperty('--iz', 1 / z);
    var L = level(); root.dataset.lv = L;
    if (L >= 1 && !imgsOn) { imgsOn = true; [].forEach.call(nodesEl.querySelectorAll('img[data-src]'), function (im) { im.src = im.dataset.src; im.removeAttribute('data-src'); }); }
    zl.textContent = AR(Math.round(z * 100)) + '٪';
    lv.textContent = ['المستوى ١: العصور وأبرز الشخصيات', 'المستوى ٢: أسماء أكثر وصلاتها', 'المستوى ٣: كل شخص باسمه'][L];
    D.eras.forEach(function (e, i) { var t = heads.children[i], x = e[2] * z + tx, w = e[3] * z; t.style.left = x + 'px'; t.style.width = w + 'px'; t.style.opacity = (x + w < 0 || x > size().w) ? 0 : 1; t.classList.toggle('sm', w < 150); });
    drawMini();
  }
  function setView(nz, ntx, nty, anim) {
    z = Math.max(fitZ() * 0.8, Math.min(2.6, nz)); tx = ntx; ty = nty;
    world.classList.toggle('anim', !!anim && !RM); heads.classList.toggle('anim', !!anim && !RM);
    apply();
    if (anim) { clearTimeout(setView.t); setView.t = setTimeout(function () { world.classList.remove('anim'); heads.classList.remove('anim'); }, 650); }
  }
  function fit(anim) { var s = size(), f = fitZ(); setView(f, (s.w - W * f) / 2, (s.h - H * f) / 2, anim); }
  function zoomAt(f, cx, cy, anim) { var nz = Math.max(fitZ() * 0.8, Math.min(2.6, z * f)); setView(nz, cx - (cx - tx) * (nz / z), cy - (cy - ty) * (nz / z), anim); }
  function flyTo(p) { var s = size(), nz = Math.max(z, 1.05), panelW = panel.hidden ? 0 : (s.w > 760 ? 420 : 0), cx = panelW ? (s.w + panelW) / 2 : s.w / 2, cy = s.w > 760 ? s.h / 2 : s.h * 0.32; setView(nz, cx - p.x * nz, cy - p.y * nz, true); }
  // ---------- minimap ----------
  var MW = 240, MH = 76, mz = MW / W;
  D.eras.forEach(function (e, i) { var r = document.createElementNS(NS, 'rect'); r.setAttribute('x', e[2] * mz); r.setAttribute('width', e[3] * mz); r.setAttribute('height', MH); r.setAttribute('fill', i % 2 ? '#1F2330' : '#262B39'); mini.appendChild(r); });
  N.forEach(function (p) { if (p.tier > 1) return; var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', p.x * mz); c.setAttribute('cy', p.y * MH / H); c.setAttribute('r', p.tier === 0 ? 3 : 1.5); c.setAttribute('fill', p.tier === 0 ? '#F6E3A1' : '#D9B66A'); mini.appendChild(c); });
  var vr = document.createElementNS(NS, 'rect'); vr.setAttribute('class', 'vr'); mini.appendChild(vr);
  function drawMini() { var s = size(); vr.setAttribute('x', Math.max(0, -tx / z * mz)); vr.setAttribute('y', Math.max(0, -ty / z * MH / H)); vr.setAttribute('width', Math.min(MW, s.w / z * mz)); vr.setAttribute('height', Math.min(MH, s.h / z * MH / H)); }
  mini.addEventListener('click', function (e) { var r = mini.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H, s = size(); setView(Math.max(z, 0.6), s.w / 2 - x * Math.max(z, 0.6), s.h / 2 - y * Math.max(z, 0.6), true); });
  // ---------- links shown ----------
  function refreshLines() {
    lines.forEach(function (el, k) { var l = D.l[k], mine = sel && (l[0] === sel.i || l[1] === sel.i); var show = on[l[2]] && (l[2] !== 'g' || mine || !sel); el.style.display = show ? '' : 'none'; el.classList.toggle('on', !!mine); el.classList.toggle('sel', k === edge); });
    root.classList.toggle('has-sel', !!sel);
    var nb = {}; if (sel) sel.adj.forEach(function (k) { var l = D.l[k]; if (on[l[2]]) { nb[l[0]] = 1; nb[l[1]] = 1; } });
    els.forEach(function (b, i) { b.classList.toggle('on', !!sel && sel.i === i); b.classList.toggle('nb', !!nb[i] && (!sel || sel.i !== i)); });
    pillsEl.innerHTML = '';
    if (sel) sel.adj.forEach(function (k) {
      var l = D.l[k]; if (!on[l[2]] || l[2] === 'g') return;
      var a = N[l[0]], b = N[l[1]], p = h('button', 'at-pill k-' + l[2] + (k === edge ? ' cur' : ''), l[3]); p.type = 'button';
      p.style.left = (a.x + b.x) / 2 + 'px'; p.style.top = (a.y + b.y) / 2 + 'px'; p.onclick = function () { openEdge(k); }; pillsEl.appendChild(p);
    });
  }
  // ---------- panel ----------
  var cache = {};
  var load = function (id) { if (!cache[id]) cache[id] = fetch(u + 'assets/atlas/' + encodeURIComponent(id.replace(/:/g, '_')) + '.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }); return cache[id]; };
  function disc(p, big) { var d = h('span', 'pd' + (big ? ' big' : '') + (p.era >= 7 ? ' nt' : '') + (p.id === 't:jesus' ? ' xc' : '')); if (p.img) { var im = h('img'); im.src = u + p.img; im.alt = ''; d.appendChild(im); } else d.textContent = p.id === 't:jesus' ? '✦' : p.n.replace(/^ال/, '').charAt(0); return d; }
  function closeBtn() { var x = h('button', 'at-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'إغلاق'); x.onclick = function () { pick(null, true); }; return x; }
  function openPanel(p) {
    panel.hidden = false; panel.innerHTML = ''; panel.className = 'at-panel';
    var top = h('div', 'ph'); top.appendChild(disc(p, true)); var t = h('div', 't'); t.appendChild(h('small', '', D.eras[p.era][0])); t.appendChild(h('h2', '', p.n)); t.appendChild(h('span', '', p.role || (p.c ? 'يظهر في ' + (p.c === 1 ? 'أصحاح واحد مدروس' : p.c === 2 ? 'أصحاحين مدروسين' : AR(p.c) + (p.c <= 10 ? ' أصحاحات مدروسة' : ' أصحاحاً مدروساً')) : ''))); top.appendChild(t); top.appendChild(closeBtn()); panel.appendChild(top);
    var body = h('div', 'pb'); panel.appendChild(body); var sum = h('p', 'sum', '…'); body.appendChild(sum);
    var ev = h('div'), rd = h('div'), lk = h('div'); body.appendChild(ev); body.appendChild(rd); body.appendChild(lk);
    // links, grouped by kind; "in one chapter" last
    var ks = p.adj.slice().sort(function (a, b) { var o = 'fmtecg'; return o.indexOf(D.l[a][2]) - o.indexOf(D.l[b][2]) || (D.l[b][6] ? D.l[b][6].length : 0) - (D.l[a][6] ? D.l[a][6].length : 0); });
    lk.appendChild(h('h3', '', 'صلاته (' + AR(ks.length) + ')'));
    var list = h('div', 'links'); lk.appendChild(list);
    ks.forEach(function (k) { var l = D.l[k], o = N[l[0] === p.i ? l[1] : l[0]], b = h('button', 'lk'); b.type = 'button'; b.appendChild(h('i', 'k-' + l[2])); var s = h('span'); s.appendChild(h('b', '', o.n)); s.appendChild(h('small', '', l[3])); b.appendChild(s); if (l[4]) b.appendChild(h('em', '', l[4])); b.onclick = function () { openEdge(k); }; list.appendChild(b); });
    if (p.href) { var a = h('a', 'full', p.href === 'tree.html' ? 'مكانه في شجرة العائلة ‹' : 'البطاقة الكاملة للشخصية ‹'); a.href = u + p.href; body.appendChild(a); }
    load(p.id).then(function (d) {
      if (sel !== p || edge >= 0) return;
      sum.textContent = d.sum || p.role || '';
      if (d.ev && d.ev.length) { ev.appendChild(h('h3', '', 'أهم الأحداث في حياته')); var ol = h('ol', 'evs'); d.ev.forEach(function (e) { var li = h('li'); li.appendChild(h('b', '', e[0])); if (e[2]) { var a = h('a', '', e[1]); a.href = u + e[2]; li.appendChild(a); } else li.appendChild(h('small', '', e[1])); ol.appendChild(li); }); ev.appendChild(ol); }
      if (d.read && d.read.length) { rd.appendChild(h('h3', '', 'أين تقرأ عنه')); var c = h('div', 'reads'); d.read.forEach(function (r) { var a = h('a', '', r[0]); a.href = u + r[1]; c.appendChild(a); }); rd.appendChild(c); }
    });
  }
  function openEdge(k) {
    edge = k; refreshLines(); var l = D.l[k], a = N[l[0]], b = N[l[1]];
    panel.hidden = false; panel.innerHTML = ''; panel.className = 'at-panel dk';
    var top = h('div', 'eh'); var back = h('button', 'back', '→ رجوع إلى ' + sel.n); back.type = 'button'; back.onclick = function () { edge = -1; refreshLines(); openPanel(sel); }; top.appendChild(back); top.appendChild(h('span', 'chip k-' + l[2], KIND[l[2]])); panel.appendChild(top);
    var duo = h('div', 'duo'); [a, b].forEach(function (p, i) { var c = h('button', 'who'); c.type = 'button'; c.appendChild(disc(p)); c.appendChild(h('b', '', p.n)); c.onclick = function () { pick(p, true); }; duo.appendChild(c); if (!i) duo.appendChild(h('span', 'bar k-' + l[2])); }); panel.appendChild(duo);
    panel.appendChild(h('p', 'sent', l[3]));
    if (l[5]) { var v = h('a', 'vref', 'اقرأ الآية: ' + l[4] + ' ‹'); v.href = u + l[5]; panel.appendChild(v); }
    if (l[6] && l[6].length) {
      panel.appendChild(h('h3', '', 'ماذا جمع بينهما في الأصحاحات؟'));
      var box = h('div', 'evbox', 'يُحمّل…'); panel.appendChild(box);
      Promise.all([load(a.id), load(b.id)]).then(function (m) {
        box.textContent = '';
        l[6].forEach(function (c) { var ch = D.c[c], card = h('div', 'ev'), t = h('a', 'ttl', ch[2] + ' ' + AR(ch[1])); t.href = u + 'book/' + ch[0] + '/' + ch[1] + '.html'; card.appendChild(t); [[a, m[0]], [b, m[1]]].forEach(function (x) { var s = x[1].apps && x[1].apps[c]; if (s) { var pp = h('p'); pp.appendChild(h('b', '', x[0].n + ': ')); pp.appendChild(document.createTextNode(s)); card.appendChild(pp); } }); box.appendChild(card); });
      });
    }
  }
  function pick(p, push) {
    sel = p; edge = -1; refreshLines();
    if (!p) { panel.hidden = true; if (push) try { history.pushState({}, '', location.pathname); } catch (e) {} return; }
    openPanel(p); flyTo(p);
    if (push) try { history.pushState({ at: p.id }, '', '#' + encodeURIComponent(p.id)); } catch (e) {}
  }
  // ---------- input: drag, pinch, wheel, keys ----------
  var pts = {}, start = null, moved = false;
  stage.addEventListener('pointerdown', function (e) { if (e.target.closest('.at-zoom,.at-mini,.at-leg')) return; pts[e.pointerId] = { x: e.clientX, y: e.clientY }; moved = false; start = { tx: tx, ty: ty, z: z, pts: JSON.parse(JSON.stringify(pts)) }; });
  window.addEventListener('pointermove', function (e) {
    if (!pts[e.pointerId] || !start) return; pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pts), r = stage.getBoundingClientRect();
    if (ids.length === 1 && start.pts[ids[0]]) { var dx = e.clientX - start.pts[ids[0]].x, dy = e.clientY - start.pts[ids[0]].y; if (Math.abs(dx) + Math.abs(dy) > 5) moved = true; if (moved) setView(start.z, start.tx + dx, start.ty + dy); }
    else if (ids.length >= 2 && start.pts[ids[0]] && start.pts[ids[1]]) {
      var a0 = start.pts[ids[0]], b0 = start.pts[ids[1]], a1 = pts[ids[0]], b1 = pts[ids[1]];
      var d0 = Math.hypot(a0.x - b0.x, a0.y - b0.y) || 1, d1 = Math.hypot(a1.x - b1.x, a1.y - b1.y), f = d1 / d0;
      var cx0 = (a0.x + b0.x) / 2 - r.left, cy0 = (a0.y + b0.y) / 2 - r.top, cx1 = (a1.x + b1.x) / 2 - r.left, cy1 = (a1.y + b1.y) / 2 - r.top;
      var nz = Math.max(fitZ() * 0.8, Math.min(2.6, start.z * f)); moved = true;
      setView(nz, cx1 - (cx0 - start.tx) * (nz / start.z), cy1 - (cy0 - start.ty) * (nz / start.z));
    }
  });
  var end = function (e) { delete pts[e.pointerId]; start = Object.keys(pts).length ? { tx: tx, ty: ty, z: z, pts: JSON.parse(JSON.stringify(pts)) } : null; };
  window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  stage.addEventListener('click', function (e) {
    if (moved) { moved = false; return; }
    var b = e.target.closest('.at-n'); if (b) { pick(N[+b.dataset.i], true); return; }
    if (!e.target.closest('.at-pill,.at-zoom,.at-mini,.at-leg') && sel) pick(null, true);
  });
  stage.addEventListener('wheel', function (e) { e.preventDefault(); var r = stage.getBoundingClientRect(); zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  stage.addEventListener('keydown', function (e) {
    var s = size(), m = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
    if (m) { e.preventDefault(); setView(z, tx + m[0], ty + m[1]); } else if (e.key === '+' || e.key === '=') zoomAt(1.25, s.w / 2, s.h / 2, true); else if (e.key === '-') zoomAt(0.8, s.w / 2, s.h / 2, true); else if (e.key === 'Escape' && sel) pick(null, true);
  });
  root.querySelector('[data-z="in"]').onclick = function () { var s = size(); zoomAt(1.35, s.w / 2, s.h / 2, true); };
  root.querySelector('[data-z="out"]').onclick = function () { var s = size(); zoomAt(1 / 1.35, s.w / 2, s.h / 2, true); };
  root.querySelector('[data-z="fit"]').onclick = function () { pick(null, true); fit(true); };
  [].forEach.call(root.querySelectorAll('[data-kind]'), function (b) { b.onclick = function () { var k = b.dataset.kind; on[k] = on[k] ? 0 : 1; b.setAttribute('aria-pressed', on[k] ? 'true' : 'false'); refreshLines(); }; });
  // ---------- search ----------
  var norm = function (s) { return String(s).replace(/[ً-ْٰـ]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim(); };
  var found = [];
  q.addEventListener('input', function () {
    var v = norm(q.value); hitsEl.innerHTML = ''; found = [];
    if (!v) { hitsEl.hidden = true; return; }
    found = N.filter(function (p) { return norm(p.n).indexOf(v) === 0; }).concat(N.filter(function (p) { var n = norm(p.n); return n.indexOf(v) > 0; })).slice(0, 8);
    found.forEach(function (p) { var b = h('button', '', ''); b.type = 'button'; b.setAttribute('role', 'option'); b.appendChild(h('b', '', p.n)); b.appendChild(h('small', '', D.eras[p.era][0])); b.onclick = function () { go(p); }; hitsEl.appendChild(b); });
    if (!found.length) hitsEl.appendChild(h('p', '', 'لا يوجد اسم بهذا الشكل في الأطلس بعد.'));
    hitsEl.hidden = false;
  });
  var go = function (p) { q.value = ''; hitsEl.hidden = true; pick(p, true); };
  q.addEventListener('keydown', function (e) { if (e.key === 'Enter' && found[0]) { e.preventDefault(); go(found[0]); } if (e.key === 'Escape') hitsEl.hidden = true; });
  document.addEventListener('click', function (e) { if (!e.target.closest('.at-q')) hitsEl.hidden = true; });
  // ---------- start ----------
  var fromHash = function () { var id = decodeURIComponent(location.hash.slice(1)); id = D.al[id] || id; var p = byId[id]; if (p) pick(p, false); else pick(null, false); };
  addEventListener('popstate', fromHash);
  addEventListener('resize', function () { apply(); });
  fit(false); refreshLines(); fromHash();
})();
