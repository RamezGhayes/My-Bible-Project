// v13 «أطلس الشخصيات» (src/v2/atlas.mjs): a sky of every named person of the Bible. Each era is a cluster with its own
// colour, right to left in the order of the story; family and companions are joined by soft threads of light.
// Choose a person: everything else fades, their links light up one by one, light runs along each thread to the person
// at the other end, and the panel tells who they are. Two canvases: the sky (redrawn when the view moves) and the light
// on top (animated only while someone is chosen or hovered). Drag with momentum, pinch, wheel, keys; Back goes back.
(function () {
  var root = document.getElementById('at'); if (!root) return;
  var u = root.getAttribute('data-u') || '';
  fetch(u + 'assets/atlas/data.json').then(function (r) { return r.json(); }).then(run).catch(function (e) { var l = root.querySelector('.at-load'); if (l) l.textContent = 'تعذّر تحميل الأطلس. أعد تحميل الصفحة.'; if (window.console) console.error(e); });
  function run(D) {
  var ld = root.querySelector('.at-load'); if (ld) ld.remove();
  var stage = root.querySelector('.at-stage'), pillsEl = root.querySelector('.at-pills'), heads = root.querySelector('.at-heads');
  var panel = root.querySelector('.at-panel'), zl = root.querySelector('.at-zl'), lv = root.querySelector('.at-lv'), mini = root.querySelector('.at-mini svg');
  var q = root.querySelector('.at-q input'), hitsEl = root.querySelector('.at-hits');
  var mk = function (c) { var e = document.createElement('canvas'); e.className = c; e.setAttribute('aria-hidden', 'true'); stage.insertBefore(e, stage.firstChild); return e; };
  var fxc = mk('at-cv fx'), cv = mk('at-cv'); var ctx = cv.getContext('2d'), fx = fxc.getContext('2d');
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';
  var AR = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var h = function (t, c, x) { var e = document.createElement(t); if (t === 'a') { e.target = '_blank'; e.rel = 'noopener'; } if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var KIND = { f: 'العائلة', m: 'زواج', t: 'معلّم وتلميذ', c: 'مواجهة', e: 'حدث جمعهما', v: 'في آية واحدة' };
  var KC = { f: '#F2C14E', m: '#FF6FA8', t: '#5FA8FF', c: '#FF6B4A', e: '#3DDC97', v: '#B79CFF' };
  var KORD = 'fmtcev', MAXZ = 9;
  var KCL = { f: '#FFE6A6', m: '#FFC2DA', t: '#C3DEFF', c: '#FFC1B3', e: '#B5F5D8', v: '#DCCFFF' }; // the same colours, lighter, for names
  // the map shows a short name; the full one (with its verse, to tell people of the same name apart) is in the panel
  var shortN = function (s) { return String(s).replace(/\s*\([^)]*\)\s*$/, ''); };
  // one colour per era, like stars of different kinds
  var EC = ['#E879A9', '#F49160', '#F2C14E', '#A3D977', '#F06272', '#F5A35C', '#4FD1C5', '#B39DDB', '#5DADEC', '#7FD8F5'];
  var NT_ERA = 8;
  var N = D.n.map(function (x, i) { return { i: i, id: x[0], n: x[1], era: x[2], tier: x[3], x: x[4], y: x[5], img: x[6], href: x[7], role: x[8], c: x[9] || 0, f: x[10], first: x[11] || '', adj: [] }; });
  var byId = {}; N.forEach(function (p) { byId[p.id] = p; });
  D.l.forEach(function (l, k) { N[l[0]].adj.push(k); N[l[1]].adj.push(k); });
  var on = { f: 1, m: 1, t: 1, c: 1, e: 1, v: 0 }, sel = null, edge = -1, hover = null, nb = {};
  // reading comfort, kept for next time (browser storage can be off: then it simply starts at the default)
  var TS = 1, ALL = false; try { TS = +localStorage.getItem('sola:v1:atlas-ts') || 1; ALL = localStorage.getItem('sola:v1:atlas-all') === '1'; } catch (e) {}
  var applyTS = function () { root.style.setProperty('--ats', TS); try { localStorage.setItem('sola:v1:atlas-ts', TS); localStorage.setItem('sola:v1:atlas-all', ALL ? '1' : '0'); } catch (e) {} };
  applyTS();
  var z = 1, tx = 0, ty = 0, W = D.W, H = D.H, SW = 0, SH = 0, DPR = 1;
  var CELL = 120, grid = {}; N.forEach(function (p) { var k = Math.floor(p.x / CELL) + ':' + Math.floor(p.y / CELL); (grid[k] = grid[k] || []).push(p); });
  D.eras.forEach(function (e, i) { var t = h('div', 'at-head'); t.style.setProperty('--ec', EC[i]); t.appendChild(h('b', '', e[0])); t.appendChild(h('small', '', AR(e[1]) + ' · ' + AR(e[5]) + ' شخصية')); heads.appendChild(t); });
  // glow sprites, one per colour, drawn once
  var sprites = {};
  function sprite(col) { if (sprites[col]) return sprites[col]; var s = document.createElement('canvas'); s.width = s.height = 64; var g = s.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, col); gr.addColorStop(0.25, col); gr.addColorStop(0.45, hexA(col, 0.35)); gr.addColorStop(1, hexA(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return (sprites[col] = s); }
  function hexA(c, a) { var n = parseInt(c.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
  var colOf = function (p) { return p.tier === 0 ? '#F6E3A1' : EC[p.era] || '#ccc'; };
  // ---------- view ----------
  var level = function () { return z < 0.38 ? 0 : z < 0.9 ? 1 : 2; };
  var fitZ = function () { return Math.min(SW / (W + 40), SH / (H + 20)); };
  var minZ = function () { return fitZ() * 0.85; };
  function resize() { var r = stage.getBoundingClientRect(); SW = r.width; SH = r.height; DPR = Math.min(2, window.devicePixelRatio || 1); [cv, fxc].forEach(function (c) { c.width = Math.round(SW * DPR); c.height = Math.round(SH * DPR); c.style.width = SW + 'px'; c.style.height = SH + 'px'; }); }
  var queued = false; function draw() { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; paint(); }); } }
  function setView(nz, ntx, nty) { z = Math.max(minZ(), Math.min(MAXZ, nz)); tx = ntx; ty = nty; draw(); }
  function fit() { var f = fitZ(); if (SW <= 760) { var zz = SH / (H + 40) * 1.05; setView(zz, SW - W * zz + 10, (SH - H * zz) / 2); return; } setView(f, (SW - W * f) / 2, (SH - H * f) / 2); }
  // all camera moves go through one animation: fly, zoom buttons, wheel and momentum
  var cam = null;
  function animateTo(nz, ntx, nty, dur) {
    nz = Math.max(minZ(), Math.min(MAXZ, nz));
    if (RM) { setView(nz, ntx, nty); return; }
    var z0 = z, x0 = tx, y0 = ty, t0 = performance.now(); dur = dur || 700; cancelAnimationFrame(cam);
    (function step(t) { var k = Math.min(1, (t - t0) / dur), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; var zz = Math.exp(Math.log(z0) + (Math.log(nz) - Math.log(z0)) * e); z = zz; tx = x0 + (ntx - x0) * e; ty = y0 + (nty - y0) * e; paint(); if (k < 1) cam = requestAnimationFrame(step); })(t0);
  }
  function zoomTo(f, cx, cy, dur) { var nz = Math.max(minZ(), Math.min(MAXZ, z * f)); animateTo(nz, cx - (cx - tx) * (nz / z), cy - (cy - ty) * (nz / z), dur); }
  function flyTo(p) { var nz = Math.max(z, 1.05), wide = SW > 760, pw = !panel.hidden && wide ? 420 : 0, cx = pw ? (SW + pw) / 2 : SW / 2, cy = wide ? SH / 2 : SH * 0.3; animateTo(nz, cx - p.x * nz, cy - p.y * nz, 900); }
  var imgs = {};
  function imgOf(p) { if (!p.img) return null; var im = imgs[p.i]; if (!im) { im = imgs[p.i] = new Image(); im.onload = draw; im.src = u + p.img; } return im.complete && im.naturalWidth ? im : null; }
  // ---------- the sky ----------
  var R0 = [22, 14, 9, 6];
  function rad(p, L) { var g = z > 1.4 ? Math.min(1.9, z / 1.4) : 1; return rad0(p, L) * (p.tier >= 2 ? g : 1); }
  function rad0(p, L) { if (L === 0) return p.tier === 0 ? 18 : p.tier === 1 ? 7 : p.tier === 2 ? 3.6 : 2.2; if (L === 1) return p.tier === 0 ? 22 : p.tier === 1 ? 11 : p.tier === 2 ? 6 : 3.6; return R0[p.tier]; }
  var curve = function (ax, ay, bx, by) { var mx = (ax + bx) / 2, my = (ay + by) / 2, dx = bx - ax, dy = by - ay; return [mx - dy * 0.12, my + dx * 0.12]; };
  function paint() {
    var L = level(); root.dataset.lv = L;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, SW, SH);
    var sx = function (x) { return x * z + tx; }, sy = function (y) { return y * z + ty; };
    var dimAll = !!sel;
    // nebulae: one soft cloud per era
    D.eras.forEach(function (e, i) { var x = sx(e[2]), y = sy(e[3]), r = e[4] * z * 1.15; if (x + r < 0 || x - r > SW || y + r < 0 || y - r > SH) return; var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, hexA(EC[i], dimAll ? 0.03 : 0.09)); g.addColorStop(1, hexA(EC[i], 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); });
    // threads: only up close, only between people both on screen, and very faint. The links of one person
    // light up when you point at them or choose them, so the sky stays calm and readable.
    ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    if (!dimAll && L === 2) {
      ctx.lineWidth = 1;
      for (var k = 0; k < D.l.length; k++) {
        var l = D.l[k]; if (!on[l[2]]) continue;
        var a = N[l[0]], b = N[l[1]], ax = sx(a.x), ay = sy(a.y), bx = sx(b.x), by = sy(b.y);
        if (ax < 0 || bx < 0 || ax > SW || bx > SW || ay < 0 || by < 0 || ay > SH || by > SH) continue;
        if ((!ALL && z < 1.5) && (a.tier === 3 || b.tier === 3)) continue;
        var c = curve(ax, ay, bx, by);
        ctx.strokeStyle = hexA(KC[l[2]], 0.13);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(c[0], c[1], bx, by); ctx.stroke();
      }
    }
    // stars
    var font = function (px, w) { return (w || 600) + ' ' + px + "px 'IBM Plex Sans Arabic', system-ui, sans-serif"; };
    var labels = [];
    for (var i = 0; i < N.length; i++) {
      var p = N[i], x = sx(p.x), y = sy(p.y); if (x < -40 || x > SW + 40 || y < -40 || y > SH + 40) continue;
      var strong = sel && (sel === p || nb[p.i]); if (strong) continue; // drawn on the light layer
      if (!ALL && p.tier === 3 && L < 2) continue; // the least named wait until you come closer (or ask for all names)
      var r = rad(p, L), col = colOf(p), dim = dimAll ? 0.1 : 1;
      ctx.globalAlpha = dim; ctx.drawImage(sprite(col), x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2);
      if (r >= 9) {
        ctx.globalCompositeOperation = 'source-over'; var im = imgOf(p);
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = '#0F1116'; ctx.fill();
        if (im) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 1.5, 0, 6.2832); ctx.clip(); ctx.drawImage(im, x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
        else { ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = (p.tier === 0 ? '400 ' : '700 ') + Math.round(r * 1.1) + 'px Amiri, serif'; ctx.fillText(p.tier === 0 ? '✦' : p.n.replace(/^ال/, '').charAt(0), x, y + 1); }
        ctx.lineWidth = 2; ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke();
        ctx.globalCompositeOperation = 'lighter';
      }
      if (!dimAll && (hover === p || p.tier <= 1 || (p.tier === 2 && (L >= 1 || ALL)) || (p.tier === 3 && (z >= 1.5 || (ALL && L >= 1))))) labels.push([p, x, y, r]);
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    // names (no two on top of each other: the bigger star wins)
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    // names: no box behind them, just a dark halo, and never two on top of each other (the better known wins)
    var taken = []; labels.sort(function (a, b) { return a[0] === hover ? -1 : b[0] === hover ? 1 : (a[0].tier - b[0].tier) || (b[0].c - a[0].c); });
    ctx.lineJoin = 'round';
    labels.forEach(function (q) { var p = q[0], nm = shortN(p.n), fs = (p.tier <= 1 ? 15 : p.tier === 2 ? 13 : 12) * TS; ctx.font = font(fs, p.tier <= 1 ? 700 : p.tier === 2 ? 600 : 500); var w = ctx.measureText(nm).width + 6, bx = q[1] - w / 2, by = q[2] + q[3] + 3; for (var j = 0; j < taken.length; j++) { var t = taken[j]; if (bx < t[2] && bx + w > t[0] && by < t[3] && by + fs + 3 > t[1]) return; } taken.push([bx - 4, by - 2, bx + w + 4, by + fs + 5]);
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(5,6,10,0.92)'; ctx.strokeText(nm, q[1], by + 1); ctx.fillStyle = p.tier <= 1 ? '#FFFFFF' : p.tier === 2 ? '#ECE6D8' : '#BDB7AA'; ctx.fillText(nm, q[1], by + 1); });
    labels.forEach(function (q) { var p = q[0], fs = (p.tier <= 1 ? 15 : 13) * TS; ctx.font = font(fs, p.tier <= 1 ? 700 : 500); var w = ctx.measureText(p.n).width + 8, bx = q[1] - w / 2, by = q[2] + q[3] + 3; for (var j = 0; j < taken.length; j++) { var t = taken[j]; if (bx < t[2] && bx + w > t[0] && by < t[3] && by + fs + 5 > t[1]) return; } taken.push([bx, by, bx + w, by + fs + 5]); ctx.fillStyle = 'rgba(6,7,11,0.86)'; ctx.fillRect(bx, by, w, fs + 6); ctx.fillStyle = '#FFFFFF'; ctx.fillText(p.n, q[1], by + 2); });
    D.eras.forEach(function (e, i) { var t = heads.children[i], x = sx(e[2]), y = sy(e[3] - e[4]) - 36, w = e[4] * 2 * z; t.style.transform = 'translate(' + (x - 110) + 'px,' + Math.max(4, y) + 'px)'; t.style.opacity = x + w / 2 < 0 || x - w / 2 > SW || y > SH ? 0 : dimAll ? 0.3 : z > 1.6 ? 0.45 : 1; t.classList.toggle('sm', w < 160); });
    zl.textContent = AR(Math.round(z * 100)) + '٪';
    lv.textContent = ['العصور وأبرز الشخصيات', 'أسماء أكثر: كبّر لترى الجميع', z >= 1.5 ? 'كل شخص باسمه' : 'كبّر أكثر لترى كل الأسماء'][L];
    drawMini(); markEra(); light(performance.now());
  }
  // ---------- the light: the chosen person's links ----------
  var t0sel = 0, running = null, ringPos = {};
  function light(now) {
    fx.setTransform(DPR, 0, 0, DPR, 0, 0); fx.clearRect(0, 0, SW, SH);
    var who = sel || hover; if (!who) { placePills(); return; }
    var sx = function (x) { return x * z + tx; }, sy = function (y) { return y * z + ty; }, L = level();
    var age = sel ? (now - t0sel) / 1000 : 1, links = [];
    who.adj.forEach(function (k) { var l = D.l[k]; if (on[l[2]]) links.push([N[l[0] === who.i ? l[1] : l[0]], l[2], k]); });
    if (sel && on.v && sel.tog) sel.tog.forEach(function (t, j) { var o = N[t[0]]; if (o) links.push([o, 'v', 'v' + j]); });
    links.sort(function (a, b) { return KORD.indexOf(a[1]) - KORD.indexOf(b[1]); });
    var X = sx(who.x), Y = sy(who.y);
    // when someone is chosen, the people linked to them step out of the crowd into a ring around them:
    // written links on the inner ring, "named in one verse" on the outer one, so every line and its sentence is clear
    ringPos = {};
    if (sel) {
      var inner = links.filter(function (q) { return q[1] !== 'v'; }), inIn = {}; inner.forEach(function (q) { inIn[q[0].i] = 1; }); var outer = links.filter(function (q) { return q[1] === 'v' && !inIn[q[0].i]; }).slice(0, 24);
      var keep = {}; inner.concat(outer).forEach(function (q) { keep[q[2]] = 1; }); links = links.filter(function (q) { return keep[q[2]]; });
      var room = SW <= 760 ? Math.min(SH * 0.19, SW * 0.42) : Math.min(SH * 0.44, (SW - (panel.hidden ? 0 : 420)) * 0.44), R1 = Math.max(SW <= 760 ? 70 : 110, room * 0.56), R2 = Math.max(R1 + (SW <= 760 ? 50 : 80), room);
      var e = RM ? 1 : Math.min(1, age / 0.7); e = e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
      // at most twelve on a ring: a person with many links gets more rings, so the sentences never pile up
      var rings = []; var PER = SW <= 760 ? 8 : 10; for (var ri = 0; ri < inner.length; ri += PER) rings.push([inner.slice(ri, ri + PER), R1 + (ri / PER) * (SW <= 760 ? 52 : 92) * TS, (ri / PER) * 0.5]);
      var lastR = rings.length ? rings[rings.length - 1][1] : R1; rings.push([outer, Math.max(R2, lastR + (SW <= 760 ? 50 : 80)), 0.25]);
      rings.forEach(function (g) { g[0].forEach(function (q, j) { var ang = -Math.PI / 2 + (j + g[2]) / Math.max(1, g[0].length) * Math.PI * 2, ox0 = sx(q[0].x), oy0 = sy(q[0].y); ringPos[q[2]] = [ox0 + (X + Math.cos(ang) * g[1] - ox0) * e, oy0 + (Y + Math.sin(ang) * g[1] * 0.92 - oy0) * e]; }); });
    }
    fx.globalCompositeOperation = 'lighter'; fx.lineCap = 'round';
    links.forEach(function (q, idx) {
      var o = q[0], col = KC[q[1]], rp = ringPos[q[2]], ox = rp ? rp[0] : sx(o.x), oy = rp ? rp[1] : sy(o.y), c = rp ? [(X + ox) / 2, (Y + oy) / 2] : curve(X, Y, ox, oy);
      var grow = RM || !sel ? 1 : Math.max(0, Math.min(1, (age - idx * 0.03) / 0.5)); if (grow <= 0) return;
      var picked = q[2] === edge;
      // the thread grows out from the chosen person
      var steps = 24, ptsx = [], ptsy = [];
      for (var s = 0; s <= steps * grow; s++) { var t = s / steps, u1 = 1 - t; ptsx.push(u1 * u1 * X + 2 * u1 * t * c[0] + t * t * ox); ptsy.push(u1 * u1 * Y + 2 * u1 * t * c[1] + t * t * oy); }
      [[8, 0.12], [3.5, 0.35], [1.6, 1]].forEach(function (w) { fx.strokeStyle = hexA(col, w[1] * (q[1] === 'v' ? 0.6 : 1)); fx.lineWidth = w[0] * (picked ? 1.8 : 1); fx.setLineDash(q[1] === 'c' ? [7, 6] : q[1] === 'v' ? [2, 5] : []); fx.beginPath(); fx.moveTo(ptsx[0], ptsy[0]); for (var s2 = 1; s2 < ptsx.length; s2++) fx.lineTo(ptsx[s2], ptsy[s2]); fx.stroke(); });
      fx.setLineDash([]);
      // light running along the thread, out to the other person
      if (!RM && grow >= 1) for (var d = 0; d < 2; d++) { var t2 = ((now / 1000) * 0.45 + d * 0.5 + idx * 0.137) % 1, v2 = 1 - t2, px = v2 * v2 * X + 2 * v2 * t2 * c[0] + t2 * t2 * ox, py = v2 * v2 * Y + 2 * v2 * t2 * c[1] + t2 * t2 * oy; fx.drawImage(sprite(col), px - 7, py - 7, 14, 14); }
    });
    // the people at the ends, then the chosen one, pulsing softly
    fx.globalCompositeOperation = 'source-over';
    var star = function (p, big, a, at2, noLabel, kc) { var x = at2 ? at2[0] : sx(p.x), y = at2 ? at2[1] : sy(p.y), r = Math.max(rad(p, L), big ? 18 : 9) * (big ? 1.3 : 1), col = colOf(p), im = imgOf(p);
      fx.globalAlpha = a; fx.globalCompositeOperation = 'lighter'; fx.drawImage(sprite(col), x - r * 2.8, y - r * 2.8, r * 5.6, r * 5.6); fx.globalCompositeOperation = 'source-over';
      fx.beginPath(); fx.arc(x, y, r, 0, 6.2832); fx.fillStyle = '#0F1116'; fx.fill();
      if (im) { fx.save(); fx.beginPath(); fx.arc(x, y, r - 1.5, 0, 6.2832); fx.clip(); fx.drawImage(im, x - r, y - r, 2 * r, 2 * r); fx.restore(); }
      else { fx.fillStyle = col; fx.textAlign = 'center'; fx.textBaseline = 'middle'; fx.font = (p.tier === 0 ? '400 ' : '700 ') + Math.round(r * 1.05) + 'px Amiri, serif'; fx.fillText(p.tier === 0 ? '✦' : p.n.replace(/^ال/, '').charAt(0), x, y + 1); }
      fx.lineWidth = big ? 3 : kc ? 2.5 : 2; fx.strokeStyle = big ? '#F6E3A1' : kc ? KC[kc] : col; fx.beginPath(); fx.arc(x, y, r, 0, 6.2832); fx.stroke();
      if (noLabel) { fx.globalAlpha = 1; return r; }
      var nm0 = big ? p.n : shortN(p.n);
      fx.font = (big ? '700 ' + Math.round(17 * TS) + 'px' : '600 ' + Math.round(14 * TS) + 'px') + " 'IBM Plex Sans Arabic', system-ui, sans-serif"; fx.textBaseline = 'top'; fx.textAlign = 'center';
      var lw = fx.measureText(nm0).width + 6, lb = [x - lw / 2, y + r + 4, x + lw / 2, y + r + 4 + 20 * TS]; if (!big && ftaken.some(function (o) { return lb[0] < o[2] && lb[2] > o[0] && lb[1] < o[3] && lb[3] > o[1]; })) { fx.globalAlpha = 1; return r; } ftaken.push(lb);
      var nm = big ? p.n : shortN(p.n); fx.lineJoin = 'round'; fx.lineWidth = 5; fx.strokeStyle = 'rgba(5,6,10,0.94)'; fx.strokeText(nm, x, y + r + 6); fx.fillStyle = big ? '#F6E3A1' : kc ? KCL[kc] : '#FFFFFF'; fx.fillText(nm, x, y + r + 6);
      fx.globalAlpha = 1; return r; };
    var ftaken = [[X - 50, Y - 30, X + 50, Y + 60]];
    links.forEach(function (q, idx) { var g = RM || !sel ? 1 : Math.max(0, Math.min(1, (age - idx * 0.02 - 0.3) / 0.35)); if (g > 0) star(q[0], false, g, ringPos[q[2]], false, sel ? q[1] : ''); });
    var R = star(who, !!sel, 1);
    if (!sel && hover && hover.first) { var hx = sx(hover.x), hy = sy(hover.y) - R - 12, t1 = 'أول ظهور: ' + hover.first; fx.font = '500 ' + Math.round(13 * TS) + "px 'IBM Plex Sans Arabic', system-ui, sans-serif"; var tw = fx.measureText(t1).width + 16, th = Math.round(24 * TS); fx.fillStyle = 'rgba(247,243,234,0.96)'; fx.fillRect(hx - tw / 2, hy - th, tw, th); fx.fillStyle = '#15171F'; fx.textBaseline = 'middle'; fx.fillText(t1, hx, hy - th / 2); }
    if (sel && !RM) { var ph = (now / 1000) % 1.6 / 1.6; fx.globalAlpha = 1 - ph; fx.strokeStyle = '#F6E3A1'; fx.lineWidth = 2; fx.beginPath(); fx.arc(X, Y, R + 4 + ph * 22, 0, 6.2832); fx.stroke(); fx.globalAlpha = 1; }
    placePills();
    if (!RM && (sel || hover)) { cancelAnimationFrame(running); running = requestAnimationFrame(function (t) { light(t); }); }
  }
  // ---------- the sentence on each link (buttons over the canvas) ----------
  var pills = [];
  function buildPills() {
    pillsEl.innerHTML = ''; pills = [];
    if (!sel) return;
    var n = 0;
    sel.adj.forEach(function (k) { var l = D.l[k]; if (!on[l[2]]) return; var p = h('button', 'at-pill k-' + l[2] + (k === edge ? ' cur' : ''), l[3]); p.type = 'button'; p.style.animationDelay = RM ? '0s' : (0.45 + n++ * 0.03) + 's'; p.onclick = function (e) { e.stopPropagation(); openEdge(k); }; pillsEl.appendChild(p); pills.push([p, N[l[0]], N[l[1]], k]); });
  }
  var ringHover = -1;
  function placePills() {
    pills.forEach(function (q) { var me = sel, o = q[1] === me ? q[2] : q[1], rp = ringPos[q[3]], ax = me.x * z + tx, ay = me.y * z + ty, bx = rp ? rp[0] : o.x * z + tx, by = rp ? rp[1] : o.y * z + ty, d = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / d, uy = (by - ay) / d, x = bx + ux * 16, y = by + uy * 16;
      var fx0 = ux > 0.35 ? 0 : ux < -0.35 ? -1 : -0.5, fy0 = uy > 0.6 ? 0 : uy < -0.6 ? -1 : -0.5;
      q[0].style.transform = 'translate(' + x + 'px,' + y + 'px) translate(' + fx0 * 100 + '%,' + fy0 * 100 + '%)';
      var off = x < -200 || x > SW + 200 || y < -40 || y > SH + 40; q[0].style.display = off ? 'none' : '';
      if (off) return;
      var w = q[0].offsetWidth || 120, hh = q[0].offsetHeight || 26, L0 = x + fx0 * w, T0 = y + fy0 * hh, box = [L0, T0, L0 + w, T0 + hh];
      var mine = q[3] === ringHover || q[3] === edge; q[0].classList.toggle('hov', mine); if (!mine) q[0].style.display = 'none';
    }); }
  function refreshLines() {
    nb = {}; if (sel) { sel.adj.forEach(function (k) { var l = D.l[k]; if (on[l[2]]) { nb[l[0]] = 1; nb[l[1]] = 1; } }); if (on.v && sel.tog) sel.tog.forEach(function (t) { nb[t[0]] = 1; }); }
    root.classList.toggle('has-sel', !!sel); buildPills(); draw();
  }
  // ---------- mini map ----------
  var MW = 240, MH = Math.round(240 * H / W), mz = MW / W; mini.setAttribute('viewBox', '0 0 ' + MW + ' ' + MH); mini.style.height = MH + 'px';
  D.eras.forEach(function (e, i) { var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', e[2] * mz); c.setAttribute('cy', e[3] * mz); c.setAttribute('r', e[4] * mz); c.setAttribute('fill', hexA(EC[i], 0.28)); mini.appendChild(c); });
  N.forEach(function (p) { if (p.tier > 1) return; var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', p.x * mz); c.setAttribute('cy', p.y * mz); c.setAttribute('r', p.tier === 0 ? 2.6 : 1.1); c.setAttribute('fill', p.tier === 0 ? '#F6E3A1' : EC[p.era]); mini.appendChild(c); });
  var vr = document.createElementNS(NS, 'rect'); vr.setAttribute('class', 'vr'); mini.appendChild(vr);
  function drawMini() { var x = Math.max(0, -tx / z * mz), y = Math.max(0, -ty / z * mz); vr.setAttribute('x', x); vr.setAttribute('y', y); vr.setAttribute('width', Math.max(4, Math.min(MW - x, SW / z * mz))); vr.setAttribute('height', Math.max(4, Math.min(MH - y, SH / z * mz))); }
  mini.addEventListener('click', function (e) { var r = mini.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H, nz = Math.max(z, 0.55); animateTo(nz, SW / 2 - x * nz, SH / 2 - y * nz, 800); });
  // ---------- hit test ----------
  function ringAt(cx, cy) { var best = -1, bd = 22; for (var k in ringPos) { var d = Math.hypot(ringPos[k][0] - cx, ringPos[k][1] - cy); if (d < bd) { bd = d; best = /^v/.test(k) ? k : +k; } } return best; }
  function at(cx, cy) {
    if (sel) { var hit = null; sel.adj.concat((sel.tog || []).map(function (t, j) { return 'v' + j; })).forEach(function (k) { var rp = ringPos[k]; if (!rp) return; var o = typeof k === 'string' ? N[sel.tog[+k.slice(1)][0]] : N[D.l[k][0] === sel.i ? D.l[k][1] : D.l[k][0]]; if (Math.hypot(rp[0] - cx, rp[1] - cy) < 16) hit = o; }); if (hit) return hit; }
    var wx = (cx - tx) / z, wy = (cy - ty) / z, L = level(), best = null, bd = 1e9, gx = Math.floor(wx / CELL), gy = Math.floor(wy / CELL), reach = Math.ceil(24 / z / CELL) + 1;
    for (var ix = -reach; ix <= reach; ix++) for (var iy = -reach; iy <= reach; iy++) (grid[(gx + ix) + ':' + (gy + iy)] || []).forEach(function (p) { if (!ALL && p.tier === 3 && L < 2) return; var d = Math.hypot(p.x * z + tx - cx, p.y * z + ty - cy), r = Math.max(rad(p, L), touch ? 16 : 10); if (d <= r + 6 && d < bd) { bd = d; best = p; } });
    return best;
  }
  function disc(p, big) { var d = h('span', 'pd' + (big ? ' big' : '') + (p.tier === 0 ? ' xc' : '')); d.style.setProperty('--ec', colOf(p)); if (p.img) { var im = h('img'); im.src = u + p.img; im.alt = ''; d.appendChild(im); } else d.textContent = p.tier === 0 ? '✦' : p.n.replace(/^ال/, '').charAt(0); return d; }
  function closeBtn() { var x = h('button', 'at-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'إغلاق'); x.onclick = function () { pick(null, true); }; return x; }
  var cache = {};
  var load = function (id) { if (!cache[id]) cache[id] = fetch(u + 'assets/atlas/' + encodeURIComponent(id) + '.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }); return cache[id]; };
  var sheetOpen = false;
  var wordC = function (n, one, two, few, many) { return n === 1 ? one : n === 2 ? two : AR(n) + (n <= 10 ? ' ' + few : ' ' + many); };
  function openPanel(p) {
    panel.hidden = false; panel.innerHTML = ''; panel.className = 'at-panel' + (sheetOpen ? ' open' : '');
    var grip = h('button', 'grip'); grip.type = 'button'; grip.setAttribute('aria-label', 'كبّر اللوحة أو صغّرها'); grip.setAttribute('aria-expanded', sheetOpen ? 'true' : 'false'); grip.onclick = function () { sheetOpen = !sheetOpen; panel.classList.toggle('open', sheetOpen); grip.setAttribute('aria-expanded', sheetOpen ? 'true' : 'false'); }; panel.appendChild(grip);
    var top = h('div', 'ph'); top.appendChild(disc(p, true)); var t = h('div', 't'); t.appendChild(h('small', '', D.eras[p.era][0])); t.appendChild(h('h2', '', p.n));
    var sub = h('span', 'bio', p.role || ''); t.appendChild(sub); if (p.first) t.appendChild(h('span', 'firstl', 'أول ظهور: ' + p.first)); top.appendChild(t); top.appendChild(closeBtn()); panel.appendChild(top);
    var body = h('div', 'pb'); panel.appendChild(body);
    // 1. who: the study's words where there are some, then the short description and the family
    var who = h('div', 'who-box'); body.appendChild(who);
    var sum = h('p', 'sum'), bio = h('p', 'bio2'), fam = h('p', 'fam'); who.appendChild(sum); who.appendChild(bio); who.appendChild(fam);
    // 2. where: first verse and every book that names them
    var wh = h('div', 'where'); body.appendChild(wh);
    var ev = h('div'), rd = h('div'), lk = h('div'), tg = h('div'); body.appendChild(lk); body.appendChild(ev); body.appendChild(rd); body.appendChild(tg);
    var ks = p.adj.slice().sort(function (a, b) { var o = 'fmtec'; return o.indexOf(D.l[a][2]) - o.indexOf(D.l[b][2]); });
    if (ks.length) {
      lk.appendChild(h('h3', '', 'صلاته المكتوبة (' + AR(ks.length) + ')'));
      var list = h('div', 'links'); lk.appendChild(list);
      ks.forEach(function (k) { var l = D.l[k], o = N[l[0] === p.i ? l[1] : l[0]], b = h('button', 'lk'); b.type = 'button'; b.appendChild(h('i', 'k-' + l[2])); var s = h('span'); s.appendChild(h('b', '', o.n)); s.appendChild(h('small', '', l[3])); b.appendChild(s); if (l[4]) b.appendChild(h('em', '', l[4])); b.onclick = function () { openEdge(k); }; list.appendChild(b); });
    }
    if (p.href) { var a = h('a', 'full', 'البطاقة الكاملة للشخصية ‹'); a.href = u + p.href; body.appendChild(a); }
    load(p.id).then(function (d) {
      if (sel !== p || edge !== -1) return;
      sum.textContent = d.sum || ''; sum.hidden = !d.sum; var showBio = d.bio && (d.sum || (p.role && p.role !== d.bio.split('، ')[0]) || d.bio.split('، ').length > 2); bio.textContent = showBio ? d.bio + '.' : ''; bio.hidden = !showBio; fam.textContent = d.fam || ''; fam.hidden = !d.fam; who.hidden = !d.sum && !showBio && !d.fam;
      if (d.bio) sub.textContent = p.role && p.role !== d.bio.split('، ')[0] ? p.role : d.bio.split('، ').slice(0, 2).join('، ');
      if (d.first || (d.where && d.where.length)) {
        wh.appendChild(h('h3', '', 'أين يظهر في الكتاب المقدس'));
        if (d.count) wh.appendChild(h('p', 'cnt', d.count));
        if (d.first) { var fq = h('blockquote', 'fq'); fq.appendChild(h('span', '', '«' + d.first[2] + '»')); var fa = h('a', '', d.first[0] + ' ‹'); fa.href = u + d.first[1]; fq.appendChild(fa); wh.appendChild(fq); }
        if (d.where && d.where.length) { var bw = h('div', 'books'); d.where.forEach(function (w) { var a = h('a'); a.href = u + w[2]; a.appendChild(h('b', '', w[0])); if (w[1]) a.appendChild(h('small', '', wordC(w[1], 'آية', 'آيتان', 'آيات', 'آية'))); bw.appendChild(a); }); wh.appendChild(bw); }
      }
      if (d.ev && d.ev.length) { ev.appendChild(h('h3', '', p.role || d.sum ? 'أهم الأحداث في حياته' : 'الآيات التي تذكره')); var ol = h('ol', 'evs'); d.ev.forEach(function (e) { var li = h('li'); li.appendChild(h('b', '', e[0])); if (e[2]) { var a = h('a', '', e[1]); a.href = u + e[2]; li.appendChild(a); } else li.appendChild(h('small', '', e[1])); ol.appendChild(li); }); ev.appendChild(ol); }
      if (d.read && d.read.length && d.sum) { rd.appendChild(h('h3', '', 'أهم الأصحاحات عنه')); var c = h('div', 'reads'); d.read.forEach(function (r) { var a = h('a', '', r[0]); a.href = u + r[1]; c.appendChild(a); }); rd.appendChild(c); }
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
    sel = p; edge = -1; hover = null; t0sel = performance.now();
    if (!p) { panel.hidden = true; refreshLines(); if (push) try { history.pushState({}, '', location.pathname); } catch (e) {} return; }
    openPanel(p); refreshLines(); flyTo(p);
    if (push) try { history.pushState({ at: p.id }, '', '#' + encodeURIComponent(p.id)); } catch (e) {}
  }
  // ---------- input: drag (with momentum), pinch, wheel (smooth), keys, tap ----------
  var touch = matchMedia('(pointer: coarse)').matches;
  var pts = {}, start = null, moved = false, vel = [0, 0], lastMove = null, glide = null;
  stage.addEventListener('pointerdown', function (e) { if (e.target !== cv && e.target !== fxc) return; pts[e.pointerId] = { x: e.clientX, y: e.clientY }; moved = false; cancelAnimationFrame(cam); cancelAnimationFrame(glide); vel = [0, 0]; lastMove = null; start = { tx: tx, ty: ty, z: z, pts: JSON.parse(JSON.stringify(pts)) }; });
  window.addEventListener('pointermove', function (e) {
    if (!pts[e.pointerId] || !start) { if (sel && (e.target === cv || e.target === fxc) && e.pointerType === 'mouse') { var r1 = stage.getBoundingClientRect(), rk = ringAt(e.clientX - r1.left, e.clientY - r1.top); if (rk !== ringHover) { ringHover = rk; stage.style.cursor = rk !== -1 ? 'pointer' : ''; placePills(); } return; } if ((e.target === cv || e.target === fxc) && e.pointerType === 'mouse' && !sel) { var r0 = stage.getBoundingClientRect(), hp = at(e.clientX - r0.left, e.clientY - r0.top); if (hp !== hover) { hover = hp; stage.style.cursor = hp ? 'pointer' : ''; draw(); } } return; }
    pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pts), r = stage.getBoundingClientRect(), now = performance.now();
    if (ids.length === 1 && start.pts[ids[0]]) {
      var dx = e.clientX - start.pts[ids[0]].x, dy = e.clientY - start.pts[ids[0]].y; if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
      if (moved) { if (lastMove) { var dt = Math.max(1, now - lastMove[2]); vel = [0.8 * vel[0] + 0.2 * (e.clientX - lastMove[0]) / dt, 0.8 * vel[1] + 0.2 * (e.clientY - lastMove[1]) / dt]; } lastMove = [e.clientX, e.clientY, now]; setView(start.z, start.tx + dx, start.ty + dy); }
    } else if (ids.length >= 2 && start.pts[ids[0]] && start.pts[ids[1]]) {
      var a0 = start.pts[ids[0]], b0 = start.pts[ids[1]], a1 = pts[ids[0]], b1 = pts[ids[1]];
      var f = Math.hypot(a1.x - b1.x, a1.y - b1.y) / (Math.hypot(a0.x - b0.x, a0.y - b0.y) || 1);
      var cx0 = (a0.x + b0.x) / 2 - r.left, cy0 = (a0.y + b0.y) / 2 - r.top, cx1 = (a1.x + b1.x) / 2 - r.left, cy1 = (a1.y + b1.y) / 2 - r.top;
      var nz = Math.max(minZ(), Math.min(MAXZ, start.z * f)); moved = true; vel = [0, 0];
      setView(nz, cx1 - (cx0 - start.tx) * (nz / start.z), cy1 - (cy0 - start.ty) * (nz / start.z));
    }
  });
  var end = function (e) {
    if (!pts[e.pointerId]) return;
    delete pts[e.pointerId]; start = Object.keys(pts).length ? { tx: tx, ty: ty, z: z, pts: JSON.parse(JSON.stringify(pts)) } : null;
    // momentum: the map keeps sliding a little and slows down, like a map on a phone
    if (!start && moved && !RM && lastMove && performance.now() - lastMove[2] < 80 && Math.hypot(vel[0], vel[1]) > 0.05) {
      var vx = vel[0] * 16, vy = vel[1] * 16;
      (function slide() { vx *= 0.93; vy *= 0.93; if (Math.hypot(vx, vy) < 0.3) return; setView(z, tx + vx, ty + vy); glide = requestAnimationFrame(slide); })();
    }
  };
  window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  stage.addEventListener('click', function (e) {
    if (e.target !== cv && e.target !== fxc) return;
    if (moved) { moved = false; return; }
    var r = stage.getBoundingClientRect(), p = at(e.clientX - r.left, e.clientY - r.top);
    if (p) pick(p, true); else if (sel) pick(null, true);
  });
  // wheel: zoom eases toward where it is heading instead of jumping
  var wz = null;
  stage.addEventListener('wheel', function (e) {
    e.preventDefault(); cancelAnimationFrame(cam); cancelAnimationFrame(glide);
    var r = stage.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top;
    if (e.ctrlKey || Math.abs(e.deltaY) >= Math.abs(e.deltaX)) { var target = Math.max(minZ(), Math.min(MAXZ, (wz ? wz.target : z) * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)))); wz = { target: target, cx: cx, cy: cy };
      if (!wz.run) (function step() { if (!wz) return; var nz = z + (wz.target - z) * 0.22; if (Math.abs(wz.target - z) < 0.0005) nz = wz.target; setView(nz, wz.cx - (wz.cx - tx) * (nz / z), wz.cy - (wz.cy - ty) * (nz / z)); if (nz !== wz.target) { wz.run = requestAnimationFrame(step); } else wz = null; })();
    } else setView(z, tx - e.deltaX, ty);
  }, { passive: false });
  stage.addEventListener('keydown', function (e) {
    if (e.target !== stage) return;
    var m = { ArrowLeft: [160, 0], ArrowRight: [-160, 0], ArrowUp: [0, 160], ArrowDown: [0, -160] }[e.key];
    if (m) { e.preventDefault(); animateTo(z, tx + m[0], ty + m[1], 300); } else if (e.key === '+' || e.key === '=') zoomTo(1.3, SW / 2, SH / 2, 400); else if (e.key === '-') zoomTo(1 / 1.3, SW / 2, SH / 2, 400); else if (e.key === 'Escape' && sel) pick(null, true);
  });
  root.querySelector('[data-z="in"]').onclick = function () { zoomTo(1.45, SW / 2, SH / 2, 500); };
  root.querySelector('[data-z="out"]').onclick = function () { zoomTo(1 / 1.45, SW / 2, SH / 2, 500); };
  root.querySelector('[data-z="fit"]').onclick = function () { pick(null, true); var f = fitZ(); if (SW <= 760) { var zz = SH / (H + 40) * 1.05; animateTo(zz, SW - W * zz + 10, (SH - H * zz) / 2, 800); return; } animateTo(f, (SW - W * f) / 2, (SH - H * f) / 2, 800); };
  var fs = root.querySelector('[data-z="full"]');
  if (fs) { if (!root.requestFullscreen) fs.hidden = true; fs.onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else root.requestFullscreen().catch(function () {}); }; document.addEventListener('fullscreenchange', function () { root.classList.toggle('is-full', !!document.fullscreenElement); fs.setAttribute('aria-label', document.fullscreenElement ? 'الخروج من ملء الشاشة' : 'ملء الشاشة'); setTimeout(function () { resize(); draw(); }, 60); }); }
  [].forEach.call(root.querySelectorAll('[data-ts]'), function (b) { b.onclick = function () { TS = Math.max(0.9, Math.min(1.6, Math.round((TS + 0.15 * +b.dataset.ts) * 100) / 100)); applyTS(); refreshLines(); }; });
  var allB = root.querySelector('[data-all]'); if (allB) { allB.setAttribute('aria-pressed', ALL ? 'true' : 'false'); allB.onclick = function () { ALL = !ALL; allB.setAttribute('aria-pressed', ALL ? 'true' : 'false'); applyTS(); draw(); }; }
  [].forEach.call(root.querySelectorAll('[data-kind]'), function (b) { b.onclick = function () { var k = b.dataset.kind; on[k] = on[k] ? 0 : 1; b.setAttribute('aria-pressed', on[k] ? 'true' : 'false'); refreshLines(); }; });
  // ---------- the eras, in the order of the story: one tap takes you there ----------
  var rail = h('nav', 'at-rail'); rail.setAttribute('aria-label', 'العصور');
  function flyEra(i) { var e = D.eras[i], pw = !panel.hidden && SW > 760 ? 420 : 0, nz = Math.min((SW - pw) / (e[4] * 2.3), SH / (e[4] * 2.3)), cx = pw ? (SW + pw) / 2 : SW / 2; if (sel) pick(null, true); animateTo(nz, cx - e[2] * nz, SH / 2 - e[3] * nz, 900); }
  D.eras.forEach(function (e, i) { var b = h('button', '', ''); b.type = 'button'; b.style.setProperty('--ec', EC[i]); b.appendChild(h('i')); b.appendChild(h('b', '', e[0])); b.appendChild(h('small', '', AR(e[5]))); b.title = e[1]; b.onclick = function () { flyEra(i); }; rail.appendChild(b); });
  stage.appendChild(rail);
  // which era is in the middle of the screen: its button is lit
  function markEra() { var wx = (SW / 2 - tx) / z, wy = (SH / 2 - ty) / z, best = -1, bd = 1e9; D.eras.forEach(function (e, i) { var d = Math.hypot(e[2] - wx, e[3] - wy) / e[4]; if (d < bd) { bd = d; best = i; } }); [].forEach.call(rail.children, function (b, i) { b.classList.toggle('cur', i === best && bd < 1.6 && z > fitZ() * 1.6); }); }
  // how many links of each kind, on each filter
  var kn = {}; D.l.forEach(function (l) { kn[l[2]] = (kn[l[2]] || 0) + 1; });
  [].forEach.call(root.querySelectorAll('[data-kind]'), function (b) { var k = b.dataset.kind; b.setAttribute('aria-pressed', on[k] ? 'true' : 'false'); b.style.setProperty('--k', KC[k]); if (kn[k]) b.appendChild(h('small', '', AR(kn[k]))); });
  // double click (or double tap) zooms in where you point
  stage.addEventListener('dblclick', function (e) { if (e.target !== cv && e.target !== fxc) return; var r = stage.getBoundingClientRect(); zoomTo(2, e.clientX - r.left, e.clientY - r.top, 450); });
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
  var fromHash = function () { var id = decodeURIComponent(location.hash.slice(1)); id = D.al[id] || id; var p = byId[id]; if (p) { sel = p; t0sel = performance.now(); openPanel(p); refreshLines(); var nz = 1.05, wide = SW > 760, pw = wide ? 420 : 0; setView(nz, (pw ? (SW + pw) / 2 : SW / 2) - p.x * nz, (wide ? SH / 2 : SH * 0.3) - p.y * nz); } else { sel = null; panel.hidden = true; refreshLines(); } };
  addEventListener('popstate', function () { var id = decodeURIComponent(location.hash.slice(1)); id = D.al[id] || id; var p = byId[id]; if (p) pick(p, false); else pick(null, false); });
  addEventListener('resize', function () { resize(); draw(); });
  resize(); fit(); fromHash();
  }
})();
