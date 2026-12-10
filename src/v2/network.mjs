// v13 «شبكة الشخصيات»: everyone connected to everyone, from the repo only.
// Two kinds of link, never invented:
//  - family: the family tree's own links (each person checked against a verse that names them, src/v2/tree.mjs);
//  - together: two people who appear in the same chapter study (content/books/*/chapters/*.mjs, the «people» list),
//    with what each one does in that chapter, in the study's own words.
// The page loads a compact graph; what happened in each chapter is fetched per person (assets/net/<id>.json).
import { ar, esc, refHref, refLabel } from '../lib.mjs';

export function networkData({ list, hasPage, imgOf, hrefOf, links, treeToPerson, treeNames }) {
  const people = list.filter(hasPage);
  const chapters = [], chIdx = new Map();
  const chKey = (a) => { const k = a.b.id + ':' + a.n; if (!chIdx.has(k)) { chIdx.set(k, chapters.length); chapters.push([a.b.slug, a.n, a.b.name.replace(/^(سفر|إنجيل|رسالة) /, '')]); } return chIdx.get(k); };
  const nodes = new Map();
  for (const p of people) nodes.set(p.id, { id: p.id, n: String(p.prof ? p.prof.n : p.label).trim(), t: p.testament, c: p.chapters, img: imgOf(p.id), h: hrefOf(p), pr: p.prof ? 1 : 0, role: p.prof ? p.prof.role : '' });
  // who is in each chapter
  const inCh = new Map(), apps = new Map();
  for (const p of people) {
    const mine = {};
    for (const a of p.apps) { const k = chKey(a); if (!inCh.has(k)) inCh.set(k, new Set()); inCh.get(k).add(p.id); if (a.d) mine[k] = mine[k] ? mine[k] + ' ' + a.d : a.d; }
    apps.set(p.id, mine);
  }
  const E = new Map(), key = (a, b) => (a < b ? a + '|' + b : b + '|' + a);
  const edge = (a, b) => { const k = key(a, b); if (!E.has(k)) E.set(k, { a: a < b ? a : b, b: a < b ? b : a, ch: [], fam: null }); return E.get(k); };
  for (const [k, set] of inCh) { const ids = [...set]; if (ids.length > 40) continue; for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) edge(ids[i], ids[j]).ch.push(k); }
  // family links: tree ids become people ids where the tree says they are the same person; others become tree-only nodes
  const tid = (t, n) => { const pid = treeToPerson(t); if (pid && nodes.has(pid)) return pid; if (!nodes.has('t:' + t)) nodes.set('t:' + t, { id: 't:' + t, n, t: 'ot', c: 0, img: '', h: 'tree.html', pr: 0, role: 'في شجرة العائلة', tree: 1 }); return 't:' + t; };
  for (const L of links) { const a = tid(L.a, L.an), b = tid(L.b, L.bn); if (a === b) continue; const e = edge(a, b); e.fam = L.kind === 'line' ? { k: 'line', from: L.an, to: L.bn, ref: L.ref } : { k: 'side', from: L.an, to: L.bn, rel: L.rel, ref: L.ref }; }
  // drop people with no link at all
  const deg = new Map();
  for (const e of E.values()) for (const x of [e.a, e.b]) deg.set(x, (deg.get(x) || 0) + 1);
  const N = [...nodes.values()].filter((n) => deg.get(n.id));
  const idx = new Map(N.map((n, i) => [n.id, i]));
  const edges = [...E.values()].filter((e) => idx.has(e.a) && idx.has(e.b)).map((e) => [idx.get(e.a), idx.get(e.b), e.ch, e.fam]);
  return { nodes: N, edges, chapters, apps, idx };
}

// constellation of the most connected people: a force layout run at build time, so the page draws at once
export function layout(D, top = 200, W = 1200, H = 760) {
  const w = new Array(D.nodes.length).fill(0);
  for (const [a, b, ch, fam] of D.edges) { const v = ch.length + (fam ? 6 : 0); w[a] += v; w[b] += v; }
  const pick = w.map((v, i) => [v, i]).sort((x, y) => y[0] - x[0]).slice(0, top).map((x) => x[1]);
  const set = new Map(pick.map((i, k) => [i, k]));
  const E = D.edges.filter(([a, b]) => set.has(a) && set.has(b)).map(([a, b, ch, fam]) => [set.get(a), set.get(b), Math.min(1, (ch.length + (fam ? 4 : 0)) / 12)]);
  // seeded positions: OT on the right, NT on the left (Arabic reads right to left, so the story flows that way)
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const P = pick.map((i) => ({ x: (D.nodes[i].t === 'ot' ? 0.68 : 0.32) * W + (rnd() - 0.5) * 300, y: H / 2 + (rnd() - 0.5) * 420, dx: 0, dy: 0 }));
  const k = Math.sqrt((W * H) / P.length) * 0.42;
  for (let it = 0, t = 60; it < 420; it++, t *= 0.988) {
    for (const p of P) { p.dx = 0; p.dy = 0; }
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j]; let dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 0.01; const f = (k * k) / d; dx /= d; dy /= d; a.dx += dx * f; a.dy += dy * f; b.dx -= dx * f; b.dy -= dy * f; }
    for (const [i, j, wt] of E) { const a = P[i], b = P[j]; let dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 0.01; const f = ((d * d) / k) * (0.25 + wt); dx /= d; dy /= d; a.dx -= dx * f; a.dy -= dy * f; b.dx += dx * f; b.dy += dy * f; }
    for (let i = 0; i < P.length; i++) { const p = P[i], side = D.nodes[pick[i]].t === 'ot' ? 0.7 : 0.3; p.dx += (side * W - p.x) * 1.1; p.dy += (H / 2 - p.y) * 1.2; const d = Math.hypot(p.dx, p.dy) || 1; p.x += (p.dx / d) * Math.min(d, t); p.y += (p.dy / d) * Math.min(d, t); p.x = Math.max(30, Math.min(W - 30, p.x)); p.y = Math.max(30, Math.min(H - 30, p.y)); }
  }
  return { pick, P: P.map((p) => [Math.round(p.x), Math.round(p.y)]), E: E.map(([a, b, wt]) => [a, b, +wt.toFixed(2)]), W, H };
}

export function networkBody(D, L, u = '') {
  const people = D.nodes.filter((n) => !n.tree).length, fam = D.edges.filter((e) => e[3]).length, tog = D.edges.filter((e) => e[2].length).length;
  const data = { n: D.nodes.map((x) => [x.id, x.n, x.t === 'nt' ? 1 : 0, x.c, x.img, x.h, x.pr, x.role || '']), e: D.edges.map(([a, b, ch, f]) => [a, b, ch, f ? (f.k === 'line' ? [0, f.from, f.to, refHref(f.ref, 0), refLabel(f.ref)] : [1, f.from, f.to, refHref(f.ref, 0), refLabel(f.ref), f.rel]) : 0]), c: D.chapters, L };
  return `<section class="nw-h"><div class="b13-w"><p class="b13-k">استكشف · شبكة الشخصيات</p><h1>شبكة الشخصيات</h1>
<p class="b13-lead">كل شخص في الكتاب، ومع من ارتبط: بالعائلة، أو لأنهما ظهرا معاً في أصحاح واحد. اختر اسماً لترى دائرته كلها، ثم اضغط على أي صلة لترى ماذا جمع بينهما.</p>
<div class="b13-tst"><div><b>${ar(people)}</b><span>شخصية</span></div><div><b>${ar(tog)}</b><span>صلة في أحداث مشتركة</span></div><div><b>${ar(fam)}</b><span>صلة عائلية من شجرة العائلة</span></div></div></div></section>
<section class="nw" id="nw" data-u="${u}">
<div class="nw-bar"><label class="nw-q"><span class="vh">ابحث عن شخص</span><input type="search" list="nw-names" placeholder="ابحث عن شخص: داود، راعوث، بطرس…" autocomplete="off"><datalist id="nw-names">${D.nodes.map((x) => `<option value="${esc(x.n)}">`).join('')}</datalist></label>
<div class="nw-seg" role="group" aria-label="نوع الصلة"><button type="button" data-kind="all" aria-pressed="true">كل الصلات</button><button type="button" data-kind="fam" aria-pressed="false">العائلة</button><button type="button" data-kind="tog" aria-pressed="false">أحداث مشتركة</button></div>
<button type="button" class="nw-home" data-home hidden>↺ الشبكة كلها</button></div>
<div class="nw-stage"><svg class="nw-svg" viewBox="0 0 ${L.W} ${L.H}" role="img" aria-label="شبكة الشخصيات"><g class="nw-bgl" aria-hidden="true"><text x="${L.W * 0.7}" y="70" text-anchor="middle">العهد القديم</text><text x="${L.W * 0.3}" y="70" text-anchor="middle">العهد الجديد</text></g><g class="nw-e"></g><g class="nw-n"></g></svg>
<p class="nw-tip">مرّر على أي اسم لترى صلاته، واضغط لتدخل دائرته.</p>
<div class="nw-leg"><span><i class="ot"></i>العهد القديم</span><span><i class="nt"></i>العهد الجديد</span><span><i class="fam"></i>صلة عائلية</span><span><i class="tog"></i>أحداث مشتركة (السُّمك = عدد الأصحاحات)</span></div></div>
<aside class="nw-side" aria-live="polite"><div class="nw-empty"><b>كيف تقرأ الشبكة؟</b><p>الدوائر أشخاص، وحجم الدائرة بعدد الأصحاحات التي يظهر فيها. الخط الذهبي صلة عائلية، والخط الرفيع حدث جمع الاثنين في أصحاح واحد. اختر شخصاً من الشبكة أو من البحث.</p></div></aside>
</section>
<script type="application/json" id="nwdata">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script src="${u}assets/network.js" defer></script>`;
}
