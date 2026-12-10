// v13 «أطلس الشخصيات» (src/v2/atlas.mjs). One huge map you move like a map: drag, pinch, wheel or + and −.
// Drawn on a canvas so three thousand people stay smooth on a phone; people keep their size while the map zooms, and
// more names show as you come closer (three levels). Tap a person: the map flies to them, their links light up with a
// sentence on each, and the panel tells who they are, their family, the verses and where to read.
// Each person you open is a step, so Back goes back through them.
(function () {
  var root = document.getElementById('at'); if (!root) return;
  var u = root.getAttribute('data-u') || '';
  fetch(u + 'assets/atlas/data.json').then(function (r) { return r.json(); }).then(run).catch(function (e) { var l = root.querySelector('.at-load'); if (l) l.textContent = 'تعذّر تحميل الأطلس. أعد تحميل الصفحة.'; if (window.console) console.error(e); });
  function run(D) {
  var ld = root.querySelector('.at-load'); if (ld) ld.remove();
  var stage = root.querySelector('.at-stage'), pillsEl = root.querySelector('.at-pills'), heads = root.querySelector('.at-heads');
  var panel = root.querySelector('.at-panel'), zl = root.querySelector('.at-zl'), lv = root.querySelector('.at-lv'), mini = root.querySelector('.at-mini svg');
  var q = root.querySelector('.at-q input'), hitsEl = root.querySelector('.at-hits');
  var cv = document.createElement('canvas'); cv.className = 'at-cv'; cv.setAttribute('aria-hidden', 'true'); stage.insertBefore(cv, stage.firstChild);
  var ctx = cv.getContext('2d');
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var h = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var KIND = { f: 'العائلة', m: 'زواج', t: 'معلّم وتلميذ', c: 'مواجهة', e: 'حدث جمعهما', v: 'في آية واحدة' };
  var KC = { f: '#C9A24E', m: '#D17A93', t: '#5B8BE0', c: '#E0664B', e: '#A3A9B8', v: '#8E95A8' };
  var NT_ERA = 8;
  var N = D.n.map(function (x, i) { return { i: i, id: x[0], n: x[1], era: x[2], tier: x[3], x: x[4], y: x[5], img: x[6], href: x[7], role: x[8], c: x[9] || 0, f: x[10], adj: [] }; });
  var byId = {}; N.forEach(function (p) { byId[p.id] = p; });
  D.l.forEach(function (l, k) { N[l[0]].adj.push(k); N[l[1]].adj.push(k); });
  var on = { f: 1, m: 1, t: 1, c: 1, e: 1, v: 1 }, sel = null, edge = -1, hover = null, nb = {};
  var z = 1, tx = 0, ty = 0, W = D.W, H = D.H, SW = 0, SH = 0, DPR = 1;
  // spatial grid for hit tests (world units)
  var CELL = 120, grid = {}; N.forEach(function (p) { var k = Math.floor(p.x / CELL) + ':' + Math.floor(p.y / CELL); (grid[k] = grid[k] || []).push(p); });
  // era heads (DOM, ten of them)
  D.eras.forEach(function (e) { var t = h('div', 'at-head'); t.appendChild(h('b', '', e[0])); t.appendChild(h('small', '', AR(e[1]) + ' · ' + AR(e[4]) + ' شخصية')); heads.appendChild(t); });
  // ---------- view ----------
  var level = function () { return z < 0.32 ? 0 : z < 0.75 ? 1 : 2; };
  var fitZ = function () { return Math.min(SW / (W + 40), SH / (H + 20)); };
  function resize() { var r = stage.getBoundingClientRect(); SW = r.width; SH = r.height; DPR = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(SW * DPR); cv.height = Math.round(SH * DPR); cv.style.width = SW + 'px'; cv.style.height = SH + 'px'; }
  var queued = false; function draw() { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; paint(); }); } }
  function setView(nz, ntx, nty) { z = Math.max(fitZ() * 0.8, Math.min(3, nz)); tx = ntx; ty = nty; draw(); }
  function fit() { var f = fitZ(); setView(f, (SW - W * f) / 2, (SH - H * f) / 2); }
  function zoomAt(f, cx, cy) { var nz = Math.max(fitZ() * 0.8, Math.min(3, z * f)); setView(nz, cx - (cx - tx) * (nz / z), cy - (cy - ty) * (nz / z)); }
  var anim = null;
  function animateTo(nz, ntx, nty) {
    if (RM) { setView(nz, ntx, nty); return; }
    var z0 = z, x0 = tx, y0 = ty, t0 = performance.now(), dur = 650; cancelAnimationFrame(anim);
    (function step(t) { var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); var zz = Math.exp(Math.log(z0) + (Math.log(nz) - Math.log(z0)) * e); z = zz; tx = x0 + (ntx - x0) * e; ty = y0 + (nty - y0) * e; paint(); if (k < 1) anim = requestAnimationFrame(step); })(t0);
  }
  function flyTo(p) { var nz = Math.max(z, 1.05), wide = SW > 760, pw = !panel.hidden && wide ? 420 : 0, cx = pw ? (SW + pw) / 2 : SW / 2, cy = wide ? SH / 2 : SH * 0.3; animateTo(nz, cx - p.x * nz, cy - p.y * nz); }
  // ---------- images (portraits), loaded when they would show ----------
  var imgs = {};
  function imgOf(p) { if (!p.img) return null; var im = imgs[p.i]; if (!im) { im = imgs[p.i] = new Image(); im.onload = draw; im.src = u + p.img; } return im.complete && im.naturalWidth ? im : null; }
  // ---------- paint ----------
  var R0 = [26, 17, 11, 7];
  function rad(p, L) { var r = R0[p.tier]; if (L === 0) r = p.tier === 0 ? 20 : p.tier === 1 ? 9 : p.tier === 2 ? 4 : 2.2; else if (L === 1) r = p.tier === 0 ? 24 : p.tier === 1 ? 14 : p.tier === 2 ? 7 : 3.5; return r; }
  function paint() {
    var L = level(); root.dataset.lv = L;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, SW, SH);
    var sx = function (x) { return x * z + tx; }, sy = function (y) { return y * z + ty; };
    // era bands
    D.eras.forEach(function (e, i) { var x = sx(e[2]), w = e[3] * z; if (x > SW || x + w < 0) return; ctx.fillStyle = i % 2 ? 'rgba(217,182,106,0.035)' : 'rgba(0,0,0,0)'; ctx.fillRect(x, sy(0), w, H * z); ctx.fillStyle = 'rgba(217,182,106,0.12)'; ctx.fillRect(x, sy(0), 1, H * z); });
    var vis = function (x, y, m) { return x > -m && x < SW + m && y > -m && y < SH + m; };
    // links
    ctx.lineCap = 'round';
    for (var k = 0; k < D.l.length; k++) {
      var l = D.l[k]; if (!on[l[2]]) continue;
      var a = N[l[0]], b = N[l[1]], mine = sel && (l[0] === sel.i || l[1] === sel.i);
      if (sel && !mine) { if (L < 2) continue; ctx.globalAlpha = 0.04; } else ctx.globalAlpha = mine ? 1 : (L === 0 ? 0.28 : 0.45);
      var ax = sx(a.x), ay = sy(a.y), bx = sx(b.x), by = sy(b.y);
      if ((ax < 0 && bx < 0) || (ax > SW && bx > SW) || (ay < 0 && by < 0) || (ay > SH && by > SH)) continue;
      ctx.strokeStyle = k === edge ? '#F6E3A1' : KC[l[2]]; ctx.lineWidth = k === edge ? 4 : mine ? 2.6 : 1.1;
      ctx.setLineDash(l[2] === 'c' ? [6, 5] : l[2] === 'e' ? [2, 5] : []);
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    }
    if (sel && on.v && sel.tog) sel.tog.forEach(function (t, j) { var o = N[t[0]]; if (!o) return; ctx.globalAlpha = 0.9; ctx.strokeStyle = edge === 'v' + j ? '#F6E3A1' : KC.v; ctx.lineWidth = edge === 'v' + j ? 4 : 1.6; ctx.setLineDash([1, 4]); ctx.beginPath(); ctx.moveTo(sx(sel.x), sy(sel.y)); ctx.lineTo(sx(o.x), sy(o.y)); ctx.stroke(); });
    ctx.setLineDash([]); ctx.globalAlpha = 1;
    // people: the dim ones first, then neighbours, then the chosen one on top
    var order = [];
    for (var i = 0; i < N.length; i++) { var p = N[i], x = sx(p.x), y = sy(p.y); if (!vis(x, y, 60)) continue; order.push(p); }
    order.sort(function (a, b) { return (b.tier - a.tier) || 0; });
    var late = [];
    var font = function (px, w) { return (w || 600) + ' ' + px + "px 'IBM Plex Sans Arabic', system-ui, sans-serif"; };
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    function person(p, strong) {
      var x = sx(p.x), y = sy(p.y), r = rad(p, L) * (sel === p ? 1.35 : 1), dim = sel && !strong;
      ctx.globalAlpha = dim ? 0.16 : 1;
      var nt = p.era >= NT_ERA, im = r >= 9 ? imgOf(p) : null;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832);
      ctx.fillStyle = p.tier === 0 ? '#15171F' : nt ? '#2F4A7A' : '#7A4A2E'; ctx.fill();
      if (im) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 1, 0, 6.2832); ctx.clip(); ctx.drawImage(im, x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
      else if (r >= 9) { ctx.fillStyle = p.tier === 0 ? '#F6E3A1' : '#F7F3EA'; ctx.textBaseline = 'middle'; ctx.font = (p.tier === 0 ? '400 ' : '700 ') + Math.round(r * 1.05) + "px Amiri, serif"; ctx.fillText(p.tier === 0 ? '✦' : p.n.replace(/^ال/, '').charAt(0), x, y + 1); ctx.textBaseline = 'top'; }
      if (r >= 5 || strong) { ctx.lineWidth = sel === p ? 3 : strong || p.tier <= 1 ? 2 : 1; ctx.strokeStyle = sel === p || strong ? '#F6E3A1' : p.tier <= 1 ? 'rgba(217,182,106,0.85)' : 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }
      if (p.tier === 0) { ctx.globalAlpha = dim ? 0.1 : 0.35; ctx.strokeStyle = '#D9B66A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, r + 6, 0, 6.2832); ctx.stroke(); }
      var lab = sel === p || strong || hover === p || p.tier <= 1 || (p.tier === 2 && L >= 1) || L >= 2;
      if (lab && !(dim && L < 2)) {
        var fs = p.tier <= 1 || sel === p ? 14 : 12; ctx.font = font(fs, p.tier <= 1 || sel === p ? 700 : 500);
        var w = ctx.measureText(p.n).width + 10; ctx.globalAlpha = dim ? 0.3 : 1;
        ctx.fillStyle = 'rgba(15,17,22,0.78)'; ctx.fillRect(x - w / 2, y + r + 3, w, fs + 6);
        ctx.fillStyle = sel === p ? '#F6E3A1' : '#F7F3EA'; ctx.fillText(p.n, x, y + r + 5);
      }
      ctx.globalAlpha = 1;
    }
    order.forEach(function (p) { if (sel && (nb[p.i] || sel === p)) late.push(p); else person(p, false); });
    late.forEach(function (p) { if (p !== sel) person(p, true); }); if (sel && vis(sx(sel.x), sy(sel.y), 80)) person(sel, true);
    if (hover && !sel) person(hover, true);
    // DOM overlays: era heads, link labels, zoom text, mini map
    D.eras.forEach(function (e, i) { var t = heads.children[i], x = sx(e[2]), w = e[3] * z; t.style.left = x + 'px'; t.style.width = w + 'px'; t.style.opacity = x + w < 0 || x > SW ? 0 : 1; t.classList.toggle('sm', w < 150); });
    placePills(sx, sy);
    zl.textContent = AR(Math.round(z * 100)) + '٪';
    lv.textContent = ['المستوى ١: العصور وأبرز الشخصيات', 'المستوى ٢: أسماء أكثر وصلاتها', 'المستوى ٣: كل شخص باسمه'][L];
    drawMini();
  }
  // ---------- link labels for the chosen person (buttons over the canvas) ----------
  var pills = [];
  function buildPills() {
    pillsEl.innerHTML = ''; pills = [];
    if (!sel) return;
    sel.adj.forEach(function (k) { var l = D.l[k]; if (!on[l[2]]) return; var p = h('button', 'at-pill k-' + l[2] + (k === edge ? ' cur' : ''), l[3]); p.type = 'button'; p.onclick = function (e) { e.stopPropagation(); openEdge(k); }; pillsEl.appendChild(p); pills.push([p, N[l[0]], N[l[1]]]); });
  }
  function placePills(sx, sy) { pills.forEach(function (q) { var x = (sx(q[1].x) + sx(q[2].x)) / 2, y = (sy(q[1].y) + sy(q[2].y)) / 2; q[0].style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)'; q[0].style.display = x < -100 || x > SW + 100 || y < -30 || y > SH + 30 ? 'none' : ''; }); }
  function refreshLines() {
    nb = {}; if (sel) { sel.adj.forEach(function (k) { var l = D.l[k]; if (on[l[2]]) { nb[l[0]] = 1; nb[l[1]] = 1; } }); if (on.v && sel.tog) sel.tog.forEach(function (t) { nb[t[0]] = 1; }); }
    root.classList.toggle('has-sel', !!sel); buildPills(); draw();
  }
  // ---------- mini map ----------
  var MW = 240, MH = 76, mz = MW / W;
  D.eras.forEach(function (e, i) { var r = document.createElementNS(NS, 'rect'); r.setAttribute('x', e[2] * mz); r.setAttribute('width', e[3] * mz); r.setAttribute('height', MH); r.setAttribute('fill', i % 2 ? '#1F2330' : '#262B39'); mini.appendChild(r); });
  N.forEach(function (p) { if (p.tier > 1) return; var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', p.x * mz); c.setAttribute('cy', p.y * MH / H); c.setAttribute('r', p.tier === 0 ? 3 : 1.4); c.setAttribute('fill', p.tier === 0 ? '#F6E3A1' : '#D9B66A'); mini.appendChild(c); });
  var vr = document.createElementNS(NS, 'rect'); vr.setAttribute('class', 'vr'); mini.appendChild(vr);
  function drawMini() { vr.setAttribute('x', Math.max(0, -tx / z * mz)); vr.setAttribute('y', Math.max(0, -ty / z * MH / H)); vr.setAttribute('width', Math.min(MW, SW / z * mz)); vr.setAttribute('height', Math.min(MH, SH / z * MH / H)); }
  mini.addEventListener('click', function (e) { var r = mini.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H, nz = Math.max(z, 0.5); animateTo(nz, SW / 2 - x * nz, SH / 2 - y * nz); });
  // ---------- hit test ----------
  function at(cx, cy) {
    var wx = (cx - tx) / z, wy = (cy - ty) / z, L = level(), best = null, bd = 1e9, gx = Math.floor(wx / CELL), gy = Math.floor(wy / CELL), reach = Math.ceil(30 / z / CELL) + 1;
    for (var ix = -reach; ix <= reach; ix++) for (var iy = -reach; iy <= reach; iy++) (grid[(gx + ix) + ':' + (gy + iy)] || []).forEach(function (p) { var d = Math.hypot(p.x * z + tx - cx, p.y * z + ty - cy), r = Math.max(rad(p, L), 10); if (d <= r + 4 && d < bd) { bd = d; best = p; } });
    return best;
  }
  function disc(p, big) { var d = h('span', 'pd' + (big ? ' big' : '') + (p.era >= NT_ERA ? ' nt' : '') + (p.tier === 0 ? ' xc' : '')); if (p.img) { var im = h('img'); im.src = u + p.img; im.alt = ''; d.appendChild(im); } else d.textContent = p.tier === 0 ? '✦' : p.n.replace(/^ال/, '').charAt(0); return d; }
  function closeBtn() { var x = h('button', 'at-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'إغلاق'); x.onclick = function () { pick(null, true); }; return x; }
  var cache = {};
  var load = function (id) { if (!cache[id]) cache[id] = fetch(u + 'assets/atlas/' + encodeURIComponent(id) + '.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }); return cache[id]; };
  var wordC = function (n, one, two, few, many) { return n === 1 ? one : n === 2 ? two : AR(n) + (n <= 10 ? ' ' + few : ' ' + many); };
  function openPanel(p) {
    panel.hidden = false; panel.innerHTML = ''; panel.className = 'at-panel';
    var top = h('div', 'ph'); top.appendChild(disc(p, true)); var t = h('div', 't'); t.appendChild(h('small', '', D.eras[p.era][0])); t.appendChild(h('h2', '', p.n));
    t.appendChild(h('span', '', p.role || (p.c ? 'يُذكر ' + wordC(p.c, 'مرة واحدة', 'مرتين', 'مرات', 'مرة') : ''))); top.appendChild(t); top.appendChild(closeBtn()); panel.appendChild(top);
    var body = h('div', 'pb'); panel.appendChild(body);
    var sum = h('p', 'sum'), fam = h('p', 'fam'), cnt = h('p', 'cnt'); body.appendChild(sum); body.appendChild(fam); body.appendChild(cnt);
    var ev = h('div'), rd = h('div'), lk = h('div'), tg = h('div'); body.appendChild(ev); body.appendChild(rd); body.appendChild(lk); body.appendChild(tg);
    var ks = p.adj.slice().sort(function (a, b) { var o = 'fmtec'; return o.indexOf(D.l[a][2]) - o.indexOf(D.l[b][2]); });
    if (ks.length) {
      lk.appendChild(h('h3', '', 'صلاته المكتوبة (' + AR(ks.length) + ')'));
      var list = h('div', 'links'); lk.appendChild(list);
      ks.forEach(function (k) { var l = D.l[k], o = N[l[0] === p.i ? l[1] : l[0]], b = h('button', 'lk'); b.type = 'button'; b.appendChild(h('i', 'k-' + l[2])); var s = h('span'); s.appendChild(h('b', '', o.n)); s.appendChild(h('small', '', l[3])); b.appendChild(s); if (l[4]) b.appendChild(h('em', '', l[4])); b.onclick = function () { openEdge(k); }; list.appendChild(b); });
    }
    if (p.href) { var a = h('a', 'full', 'البطاقة الكاملة للشخصية ‹'); a.href = u + p.href; body.appendChild(a); }
    load(p.id).then(function (d) {
      if (sel !== p || edge !== -1) return;
      sum.textContent = d.sum || ''; sum.hidden = !d.sum; fam.textContent = d.fam || ''; fam.hidden = !d.fam; cnt.textContent = d.count || ''; cnt.hidden = !d.count;
      if (d.ev && d.ev.length) { ev.appendChild(h('h3', '', p.role || d.sum ? 'أهم الأحداث في حياته' : 'الآيات التي تذكره')); var ol = h('ol', 'evs'); d.ev.forEach(function (e) { var li = h('li'); li.appendChild(h('b', '', e[0])); if (e[2]) { var a = h('a', '', e[1]); a.href = u + e[2]; li.appendChild(a); } else li.appendChild(h('small', '', e[1])); ol.appendChild(li); }); ev.appendChild(ol); }
      if (d.read && d.read.length) { rd.appendChild(h('h3', '', 'أين تقرأ عنه')); var c = h('div', 'reads'); d.read.forEach(function (r) { var a = h('a', '', r[0]); a.href = u + r[1]; c.appendChild(a); }); rd.appendChild(c); }
      p.tog = d.tog || []; refreshLines();
      if (p.tog.length) {
        tg.appendChild(h('h3', '', 'ذُكر معهم في آية واحدة (' + AR(p.tog.length) + ')'));
        var tl = h('div', 'links'); tg.appendChild(tl);
        p.tog.forEach(function (t, j) { var o = N[t[0]]; if (!o) return; var b = h('button', 'lk'); b.type = 'button'; b.appendChild(h('i', 'k-v')); var s = h('span'); s.appendChild(h('b', '', o.n)); s.appendChild(h('small', '', 'في ' + wordC(t[2], 'آية واحدة', 'آيتين', 'آيات', 'آية'))); b.appendChild(s); b.appendChild(h('em', '', t[1][0][0])); b.onclick = function () { openTog(j); }; tl.appendChild(b); });
      }
    });
  }
  function edgeHead(a, b, kind, sentence) {
    panel.hidden = false; panel.innerHTML = ''; panel.className = 'at-panel dk';
    var top = h('div', 'eh'); var back = h('button', 'back', '→ رجوع إلى ' + sel.n); back.type = 'button'; back.onclick = function () { edge = -1; refreshLines(); openPanel(sel); }; top.appendChild(back); top.appendChild(h('span', 'chip k-' + kind, KIND[kind])); panel.appendChild(top);
    var duo = h('div', 'duo'); [a, b].forEach(function (p, i) { var c = h('button', 'who'); c.type = 'button'; c.appendChild(disc(p)); c.appendChild(h('b', '', p.n)); c.onclick = function () { pick(p, true); }; duo.appendChild(c); if (!i) duo.appendChild(h('span', 'bar k-' + kind)); }); panel.appendChild(duo);
    panel.appendChild(h('p', 'sent', sentence));
  }
  function openEdge(k) {
    edge = k; refreshLines(); var l = D.l[k];
    edgeHead(N[l[0]], N[l[1]], l[2], l[3]);
    if (l[5]) { var v = h('a', 'vref', 'اقرأ الآية: ' + l[4] + ' ‹'); v.href = u + l[5]; panel.appendChild(v); }
  }
  function openTog(j) {
    var t = sel.tog[j], o = N[t[0]]; edge = 'v' + j; refreshLines();
    edgeHead(sel, o, 'v', sel.n + ' و' + o.n + ' ذُكرا معاً في ' + wordC(t[2], 'آية واحدة', 'آيتين', 'آيات', 'آية'));
    var c = h('div', 'reads dk'); t[1].forEach(function (r) { var a = h('a', '', r[0]); a.href = u + r[1]; c.appendChild(a); }); panel.appendChild(c);
    if (t[2] > t[1].length) panel.appendChild(h('p', 'more', 'وغيرها: ' + AR(t[2] - t[1].length)));
  }
  function pick(p, push) {
    sel = p; edge = -1; hover = null;
    if (!p) { panel.hidden = true; refreshLines(); if (push) try { history.pushState({}, '', location.pathname); } catch (e) {} return; }
    p.tog = p.tog || null; openPanel(p); refreshLines(); flyTo(p);
    if (push) try { history.pushState({ at: p.id }, '', '#' + encodeURIComponent(p.id)); } catch (e) {}
  }
  // ---------- input: drag, pinch, wheel, keys, tap ----------
  var pts = {}, start = null, moved = false;
  stage.addEventListener('pointerdown', function (e) { if (e.target !== cv) return; pts[e.pointerId] = { x: e.clientX, y: e.clientY }; moved = false; cancelAnimationFrame(anim); start = { tx: tx, ty: ty, z: z, pts: JSON.parse(JSON.stringify(pts)) }; });
  window.addEventListener('pointermove', function (e) {
    if (!pts[e.pointerId] || !start) { if (e.target === cv && e.pointerType === 'mouse') { var r0 = stage.getBoundingClientRect(), hp = at(e.clientX - r0.left, e.clientY - r0.top); if (hp !== hover) { hover = hp; cv.style.cursor = hp ? 'pointer' : ''; draw(); } } return; }
    pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pts), r = stage.getBoundingClientRect();
    if (ids.length === 1 && start.pts[ids[0]]) { var dx = e.clientX - start.pts[ids[0]].x, dy = e.clientY - start.pts[ids[0]].y; if (Math.abs(dx) + Math.abs(dy) > 5) moved = true; if (moved) setView(start.z, start.tx + dx, start.ty + dy); }
    else if (ids.length >= 2 && start.pts[ids[0]] && start.pts[ids[1]]) {
      var a0 = start.pts[ids[0]], b0 = start.pts[ids[1]], a1 = pts[ids[0]], b1 = pts[ids[1]];
      var f = Math.hypot(a1.x - b1.x, a1.y - b1.y) / (Math.hypot(a0.x - b0.x, a0.y - b0.y) || 1);
      var cx0 = (a0.x + b0.x) / 2 - r.left, cy0 = (a0.y + b0.y) / 2 - r.top, cx1 = (a1.x + b1.x) / 2 - r.left, cy1 = (a1.y + b1.y) / 2 - r.top;
      var nz = Math.max(fitZ() * 0.8, Math.min(3, start.z * f)); moved = true;
      setView(nz, cx1 - (cx0 - start.tx) * (nz / start.z), cy1 - (cy0 - start.ty) * (nz / start.z));
    }
  });
  var end = function (e) { delete pts[e.pointerId]; start = Object.keys(pts).length ? { tx: tx, ty: ty, z: z, pts: JSON.parse(JSON.stringify(pts)) } : null; };
  window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  cv.addEventListener('click', function (e) {
    if (moved) { moved = false; return; }
    var r = stage.getBoundingClientRect(), p = at(e.clientX - r.left, e.clientY - r.top);
    if (p) pick(p, true); else if (sel) pick(null, true);
  });
  stage.addEventListener('wheel', function (e) { e.preventDefault(); var r = stage.getBoundingClientRect(); cancelAnimationFrame(anim); zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  stage.addEventListener('keydown', function (e) {
    if (e.target !== stage) return;
    var m = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
    if (m) { e.preventDefault(); setView(z, tx + m[0], ty + m[1]); } else if (e.key === '+' || e.key === '=') zoomAt(1.25, SW / 2, SH / 2); else if (e.key === '-') zoomAt(0.8, SW / 2, SH / 2); else if (e.key === 'Escape' && sel) pick(null, true);
  });
  root.querySelector('[data-z="in"]').onclick = function () { var nz = Math.min(3, z * 1.4); animateTo(nz, SW / 2 - (SW / 2 - tx) * (nz / z), SH / 2 - (SH / 2 - ty) * (nz / z)); };
  root.querySelector('[data-z="out"]').onclick = function () { var nz = Math.max(fitZ() * 0.8, z / 1.4); animateTo(nz, SW / 2 - (SW / 2 - tx) * (nz / z), SH / 2 - (SH / 2 - ty) * (nz / z)); };
  root.querySelector('[data-z="fit"]').onclick = function () { pick(null, true); var f = fitZ(); animateTo(f, (SW - W * f) / 2, (SH - H * f) / 2); };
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
  // ---------- start ----------
  var fromHash = function () { var id = decodeURIComponent(location.hash.slice(1)); id = D.al[id] || id; var p = byId[id]; if (p) { sel = p; openPanel(p); refreshLines(); var nz = 1.05, wide = SW > 760, pw = wide ? 420 : 0; setView(nz, (pw ? (SW + pw) / 2 : SW / 2) - p.x * nz, (wide ? SH / 2 : SH * 0.3) - p.y * nz); } else { sel = null; panel.hidden = true; refreshLines(); } };
  addEventListener('popstate', function () { var id = decodeURIComponent(location.hash.slice(1)); id = D.al[id] || id; var p = byId[id]; if (p) pick(p, false); else pick(null, false); });
  addEventListener('resize', function () { resize(); draw(); });
  resize(); fit(); fromHash();
  }
})();
