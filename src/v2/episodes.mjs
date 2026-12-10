// «نظرة عامة على الكتاب المقدس»: the 74 episodes, each a page with its own title and its own content, as said in the episode,
// laid out in sections with a map of the episode, numbered steps and the place of the episode in the whole series.
// Source: data/sources/overview-episodes.txt (the episode transcripts). Parsed at build time.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, ar, esc, books, chapterHref, verseText } from '../lib.mjs';
import { GROUP_COLOR } from './booksatlas.mjs';
import { IC, chWord } from './ui.mjs';
import { sheetHtml, sheetTemplates } from './psheet.mjs';
const SECT = (await import(path.join(ROOT, 'content/episode-sections.mjs'))).default;

const ORD = { 'الأولى': 1, 'الثانية': 2, 'الثالثة': 3, 'الرابعة': 4, 'الخامسة': 5, 'السادسة': 6, 'السابعة': 7, 'الثامنة': 8, 'التاسعة': 9, 'العاشرة': 10, 'الحادية عشرة': 11, 'الثانية عشرة': 12, 'الثالثة عشرة': 13, 'الرابعة عشرة': 14, 'الخامسة عشرة': 15, 'السادسة عشرة': 16 };
const num = (s) => +String(s).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
export const TOTAL = 74;

// Parts of the series (by episode number), each with a colour for the series strip.
export const EP_PARTS = [
  [1, 3, 'البداية', 'معنى النظرة العامة وترتيب الأسفار', '#8C2F1E'],
  [4, 9, 'العهد القديم في عصور', 'من البدايات إلى الرجوع من السبي', '#9A5A24'],
  [10, 14, 'أرض العهد القديم', 'خرائط فلسطين ورحلة الخروج', '#B39459'],
  [15, 26, 'العهد الجديد في نظرة واحدة', 'حياة المسيح، والكنيسة الأولى، ورحلات بولس', '#1F2A44'],
  [27, 41, 'شخصيات العهد القديم', 'من إبراهيم إلى سليمان', '#4E5D32'],
  [42, 45, 'المملكة المنقسمة', 'مملكتان من رحبعام إلى السبي', '#6B7A4A'],
  [46, 54, 'الأنبياء والعودة', 'رسالة كل نبي في زمنه، ثم عزرا ونحميا', '#7A6232'],
  [55, 58, 'ما بين العهدين', 'الفرس واليونان والمكابيون والرومان', '#5A6B8C'],
  [59, 66, 'حياة المسيح بالتفصيل', 'السنوات الثلاث، والأسبوع الأخير، واليوم الأخير', '#34496B'],
  [67, 73, 'الكنيسة الأولى وبولس', 'فيلبس وبطرس ورحلات بولس وطريقته في الكرازة', '#4B3D63'],
  [74, 74, 'الخلاصة', 'الأصحاحات المفتاحية', '#8C2F1E']
];
export const partOf = (n) => EP_PARTS.find((p) => n >= p[0] && n <= p[1]);

// ---------- Bible references said in the text («تكوين ١٢»، «أعمال ١٣: ٤»، «صموئيل التاني ٦») ----------
const ORDN = { 'الأول': ['الأول', 'الاول'], 'الثاني': ['الثاني', 'التاني'], 'الأولى': ['الأولى', 'الاولى'], 'الثانية': ['الثانية', 'التانية'], 'الثالثة': ['الثالثة', 'التالتة'] };
const ALIAS = [];
for (const b of books) {
  let base = b.name.replace(/^إنجيل /, '').replace(/ الرسل$/, '');
  const w = base.split(' ');
  const firsts = [...new Set([w[0], w[0].replace(/^ال/, '')])];
  const tails = w.length > 1 ? (ORDN[w[w.length - 1]] ? ORDN[w[w.length - 1]].map((o) => [...w.slice(1, -1), o].join(' ')) : [w.slice(1).join(' ')]) : [''];
  for (const f of firsts) for (const t of tails) ALIAS.push([(f + ' ' + t).trim(), b]);
}
// «العدد ١٥» usually means verse 15, so the book of Numbers is matched only as «سفر العدد».
const AL = ALIAS.filter(([a]) => a !== 'العدد' && a !== 'عدد').concat([['سفر العدد', books.find((b) => b.id === 'Num')]]).sort((x, y) => y[0].length - x[0].length);
const D = '[0-9٠-٩]';
const REF_RE = new RegExp(`(^|[\\s«"(\\[،؛:/])(${AL.map(([a]) => a.replace(/ /g, '\\s+')).join('|')})\\s+(${D}{1,3})(?:\\s*:\\s*(${D}{1,3}))?(?![0-9٠-٩])`, 'g');
const bookOf = (a) => (AL.find(([x]) => x === a.replace(/\s+/g, ' ')) || [])[1];
function refsIn(t) {
  const out = []; let m; REF_RE.lastIndex = 0;
  while ((m = REF_RE.exec(t))) { const b = bookOf(m[2]), ch = num(m[3]); if (b && ch >= 1 && ch <= b.chapters) out.push({ b, ch }); }
  return out;
}
const linkRefs = (h, d) => h.replace(REF_RE, (all, pre, a, c, v) => { const b = bookOf(a), ch = num(c); if (!b || ch < 1 || ch > b.chapters) return all; let vt = ''; if (v) { try { vt = verseText(`${b.id}.${ch}.${num(v)}`) || ''; } catch (e) { vt = ''; } } return `${pre}<a class="ep-ref" href="${chapterHref(b, ch, d)}${v ? '#v' + num(v) : ''}"${vt ? ` data-vt="${esc(vt)}"` : ''}>${a} ${c}${v ? ': ' + v : ''}</a>`; });
let PPL = [];
let SHOWN = new Map();
const shown = (p) => { if (p && p.person) SHOWN.set(p.id, p); return p; };
const YEAR = /([0-9٠-٩]{2,4})\s*(ق\.?\s?م|قبل الميلاد|ميلادية|م)(?=$|[\s.،؛:)])/;

// ---------- parsing ----------
const SPOKEN = [[/^(أعزائي المشاهدين،?\s*)?أهلاً ومرحباً بكم في [^.؟!]*[.؟!]\s*/, ''], [/أعزائي المشاهدين،?\s*/g, ''], [/الحلقة (اللي فاتت|الماضية)/g, 'الدرس $1'], [/الدرس اللي فاتت/g, 'الدرس اللي فات'], [/الدرس الماضية/g, 'الدرس الماضي'], [/الحلقة (الجاية|القادمة)/g, (m, x) => (x === 'الجاية' ? 'الدرس الجاي' : 'الدرس القادم')], [/الحلقة دي/g, 'الدرس ده'], [/حلقة جديدة/g, 'درس جديد'], [/ختام الحلقة/g, 'الخلاصة'], [/مقدمة الحلقة/g, 'المقدمة'], [/الحلقات/g, 'الدروس'], [/حلقات/g, 'دروس'], [/الحلقة/g, 'الدرس'], [/حلقة/g, 'درس']];
const written = (t) => SPOKEN.reduce((x, [a, b]) => x.replace(a, b), t);
const clean = (s) => written(s)
  .replace(/\s*\[\d+\.\d+\.\d+(?:\s*[-–]\s*\d+\.\d+\.\d+)?\]/g, '')
  .replace(/\s*\(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[-–،,]\s*\d{1,2}:\d{2}(?::\d{2})?)*\)/g, '')
  .replace(/\[([^\]]+)\]/g, '$1')
  .replace(/\s+([.،؛:؟!])/g, '$1')
  .replace(/\s{2,}/g, ' ')
  .trim();
const JUNK = /^(أخبرني عندما|بذلك نكون قد|إليك|هل تود|هل ترغب|هل تريد|هل تحب|ملاحظة:|\(مرفق|\(ملاحظة|أتمنى أن|يسعدني)/;
const SEP = /^[\s_—\-–=*•]+$/;
const MARK = /^(\*|•|-|[0-9٠-٩]+[.)-]|[أ-ي][.)])\s+/;

function parse() {
  const raw = fs.readFileSync(path.join(ROOT, 'data/sources/overview-episodes.txt'), 'utf8').split(/\r?\n/);
  const eps = new Map();
  let cur = null;
  for (const line of raw) {
    const t = line.trim();
    let n = 0, title = '';
    let m = t.match(/^إليك النص الحرفي الكامل للحلقة (\S+(?: عشرة)?) «([^»]+)»/);
    if (m && ORD[m[1]]) { n = ORD[m[1]]; title = m[2]; }
    m = !n && t.match(/^الحلقة ([٠-٩0-9]+|[^:]+?): (.+)$/);
    if (m) { const k = ORD[m[1]] || (/^[٠-٩0-9]+$/.test(m[1]) ? num(m[1]) : 0); if (k) { n = k; title = m[2]; } }
    if (n) {
      title = title.replace(/^نظرة عامة على الكتاب المقدس\s*\([٠-٩0-9]+\)\s*-\s*/, '').replace(/^النظرة العامة على (العهد القديم|العهد الجديد)\s*[:–-]\s*/, '').trim();
      if (eps.has(n)) { cur = null; continue; } // a repeated episode in the source: keep the first
      cur = { n, title, lines: [] };
      eps.set(n, cur);
      continue;
    }
    if (!cur || !t || SEP.test(t) || JUNK.test(t)) continue;
    cur.lines.push({ ind: line.match(/^\s*/)[0].length, t });
  }
  return [...eps.values()].sort((a, b) => a.n - b.n).map(structure);
}

// lines -> sections of blocks
function structure(E) {
  const secs = [];
  let sec = { h: '', blocks: [] };
  const push = () => { if (sec.h || sec.blocks.length) secs.push(sec); };
  let list = null;
  for (const { ind, t: rawT } of E.lines) {
    const mk = rawT.match(MARK);
    const t = clean(mk ? rawT.slice(mk[0].length) : rawT);
    if (!t) continue;
    if (mk) {
      const ordered = /^[0-9٠-٩أ-ي]/.test(mk[1]);
      if (!list) { list = { list: [], base: ind }; sec.blocks.push(list); }
      list.list.push({ ind, ordered, t });
      continue;
    }
    list = null;
    const isH = t.length <= 80 && !/[.،:؛»"]$/.test(t) && !/^[«"]/.test(t);
    if (isH) { push(); sec = { h: t, blocks: [] }; continue; }
    sec.blocks.push({ p: t, lead: /:$/.test(t) });
  }
  push();
  if (SECT[E.n]) { // titles written by hand for episodes that came without headings
    const flat = secs.flatMap((x) => x.blocks), cut = SECT[E.n];
    secs.length = 0;
    cut.forEach(([from, h], i) => secs.push({ h, blocks: flat.slice(from, cut[i + 1] ? cut[i + 1][0] : flat.length) }));
  }
  // a first section without a heading is the introduction
  if (secs[0] && !secs[0].h) secs[0].h = 'المقدمة';
  // fold heading-only sections into the next one as a small title
  const out = [];
  for (let i = 0; i < secs.length; i++) {
    const s = secs[i];
    if (!s.blocks.length && secs[i + 1] && secs[i + 1].blocks.length) { secs[i + 1].kicker = s.h; continue; }
    if (s.blocks.length) out.push(s);
  }
  const words = E.lines.reduce((a, l) => a + l.t.split(/\s+/).length, 0);
  return { n: E.n, title: E.title, secs: out, mins: Math.max(3, Math.round(words / 180)) };
}

// nested list from indents
function tree(items) {
  const root = { kids: [] }, stack = [{ ind: -1, node: root }];
  for (const it of items) {
    while (stack.length > 1 && it.ind <= stack[stack.length - 1].ind) stack.pop();
    const node = { ...it, kids: [] };
    stack[stack.length - 1].node.kids.push(node);
    stack.push({ ind: it.ind, node });
  }
  return root.kids;
}
const rich = (s) => {
  let h = esc(s);
  // «label: rest» -> bold label
  h = h.replace(/^([^:،.«»]{2,42}):\s/, '<b>$1:</b> ');
  // quotes from Scripture in «» or "" get a soft highlight
  h = h.replace(/«([^»]{3,})»/g, '<q>$1</q>').replace(/&quot;([^&]{3,}?)&quot;/g, '<q>$1</q>');
  return linkRefs(h, 1);
};
const listHtml = (nodes, depth = 0) => {
  const ordered = nodes.every((x) => x.ordered);
  // items with years become a drawn timeline
  if (depth === 0 && nodes.length >= 3 && nodes.filter((x) => YEAR.test(x.t)).length >= Math.ceil(nodes.length * 0.6)) {
    return `<ol class="ep-tl">${nodes.map((x) => { const y = x.t.match(YEAR); return `<li><span class="y">${y ? esc(y[1] + ' ' + (/ق|قبل/.test(y[2]) ? 'ق.م' : 'م')) : ''}</span><div>${rich(x.t)}${x.kids.length ? listHtml(x.kids, depth + 1) : ''}</div></li>`; }).join('')}</ol>`;
  }
  // «label: text» items become cards
  const lab = (t) => t.match(/^([^:،.«»"]{2,34}):\s+(.+)$/);
  if (depth === 0 && nodes.length >= 2 && nodes.length <= 9 && nodes.every((x) => lab(x.t))) {
    const long = nodes.reduce((a, x) => a + x.t.length, 0) / nodes.length > 110;
    return `<div class="ep-cards${long ? ' long' : ''}">${nodes.map((x, i) => { const m = lab(x.t); return `<div><em>${ar(i + 1)}</em><b>${esc(m[1])}</b><p>${rich(m[2])}</p>${x.kids.length ? listHtml(x.kids, depth + 1) : ''}</div>`; }).join('')}</div>`;
  }
  // a short ordered top-level list becomes a numbered flow (a drawn sequence of steps)
  if (depth === 0 && ordered && nodes.length >= 3 && nodes.length <= 10 && nodes.every((x) => x.t.length <= 140)) {
    return `<ol class="ep-flow">${nodes.map((x, i) => `<li><em>${ar(i + 1)}</em><div>${rich(x.t)}${x.kids.length ? listHtml(x.kids, depth + 1) : ''}</div></li>`).join('')}</ol>`;
  }
  const tag = ordered ? 'ol' : 'ul';
  return `<${tag} class="ep-l${depth ? ' sub' : ''}">${nodes.map((x) => `<li>${rich(x.t)}${x.kids.length ? listHtml(x.kids, depth + 1) : ''}</li>`).join('')}</${tag}>`;
};
const pieces = (t) => {
  if (t.length < 420) return [t];
  const sn = t.split(/(?<=[.؟!؛])\s+/), out = [];
  let cur = '';
  for (const x of sn) { if (cur && (cur + ' ' + x).length > 320) { out.push(cur); cur = x; } else cur = cur ? cur + ' ' + x : x; }
  if (cur) out.push(cur);
  return out;
};
const blockHtml = (B) => (B.list ? listHtml(tree(B.list)) : B.lead ? `<p class="ep-lead">${rich(B.p)}</p>` : pieces(B.p).map((x) => `<p class="ep-p">${rich(x)}</p>`).join(''));

// The whole series as one strip of 74 segments, coloured by part; the current episode is marked.
export const seriesStrip = (cur, d, read = true) => `<div class="ep-strip" role="img" aria-label="الدرس ${ar(cur || 0)} من ${ar(TOTAL)}">${Array.from({ length: TOTAL }, (_, i) => {
  const n = i + 1, P = partOf(n);
  return `<a href="${d ? '' : 'overview/'}ep-${n}.html" style="--c:${P[4]}"${n === cur ? ' class="on" aria-current="page"' : ''} data-ep="${n}" title="${ar(n)}"></a>`;
}).join('')}</div>`;

export const EPISODES = parse();
export const epTitle = (n) => (EPISODES.find((e) => e.n === n) || {}).title;

// a section: its visuals always shown; after about 900 letters of plain text the rest folds under «اقرأ باقي الشرح»
function secHtml(s, i) {
  let len = 0, open = [], more = [];
  for (const B of s.blocks) {
    const h = blockHtml(B);
    if (B.list || len < 900) open.push(h); else more.push(h);
    if (!B.list) len += B.p.length;
  }
  const refs = [...new Map(s.blocks.flatMap((B) => (B.list ? B.list.map((x) => x.t) : [B.p])).flatMap(refsIn).map((r) => [r.b.id + r.ch, r])).values()].slice(0, 10);
  const txt = s.blocks.flatMap((B) => (B.list ? B.list.map((x) => x.t) : [B.p])).join(' ');
  const mins = Math.max(1, Math.round(txt.split(/\s+/).length / 160));
  const who = PPL.filter((p) => new RegExp(`(^|[\\s«"(،.؛:])${p.n}(?=$|[\\s»")،.؛:؟!])`).test(txt)).slice(0, 5).map(shown);
  const glance = `<div class="ep-glance"><span class="t">${mins === 1 ? 'دقيقة' : mins === 2 ? 'دقيقتان' : ar(mins) + (mins < 11 ? ' دقائق' : ' دقيقة')}</span>${who.length ? `<span class="f">${who.map((p) => `<a href="../${p.href}" title="${esc(p.n)}" data-psheet="${p.id}"><img src="../${p.img}" alt="${esc(p.n)}" loading="lazy"></a>`).join('')}</span>` : ''}${refs.length ? `<span class="r">${chWord(refs.length)}</span>` : ''}</div>`;
  return `<section class="ep-s" id="s${i + 1}" data-mins="${mins}"><header><em>${ar(i + 1)}</em><div>${s.kicker ? `<small>${esc(s.kicker)}</small>` : ''}<h2>${esc(s.h)}</h2>${glance}</div></header>
<div class="ep-sb">${open.join('\n')}${more.length ? `<details class="ep-more"><summary>اقرأ باقي الشرح <small>(${ar(more.length)} فقرات)</small></summary>${more.join('\n')}</details>` : ''}</div>
${refs.length ? `<div class="ep-sr"><small>افتح في الكتاب</small>${refs.map((r) => `<a href="${chapterHref(r.b, r.ch, 1)}">${esc(r.b.name.replace(/^إنجيل /, ''))} ${ar(r.ch)}</a>`).join('')}</div>` : ''}</section>`;
}
// infographics at the top of a lesson: where we read (books), who is in it (faces), and the map
const MAPS_FOR = { 4: ['beginnings', 0], 13: ['exodus', 1], 14: ['exodus', 1], 27: ['abraham', 0], 28: ['abraham', 0], 30: ['jacob', 0], 31: ['joseph', 0], 33: ['exodus', 0], 34: ['exodus', 1], 35: ['exodus', 1], 23: ['paul', 0], 69: ['paul', 1], 70: ['paul', 2], 24: ['paul', 3], 25: ['paul', 3], 26: ['paul', 3] };
function infographics(E, mapPlate) {
  const all = E.secs.flatMap((s) => s.blocks.flatMap((B) => (B.list ? B.list.map((x) => x.t) : [B.p])));
  const text = all.join(' ');
  const byBook = new Map();
  for (const r of all.flatMap(refsIn)) byBook.set(r.b, (byBook.get(r.b) || 0) + 1);
  const top = [...byBook.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  const mx = top.length ? top[0][1] : 1;
  const bars = top.length >= 2 ? `<div class="ep-ig"><h3>أين نقرأ هذا الدرس؟</h3><div class="ep-bars">${top.map(([b, c]) => `<a href="../book/${b.slug}.html"><span class="t">${esc(b.name.replace(/^إنجيل /, ''))}</span><span class="b"><i style="width:${Math.max(8, (c / mx) * 100).toFixed(0)}%;background:${GROUP_COLOR[b.group] || 'var(--gold)'}"></i></span><em>${ar(c)}</em></a>`).join('')}</div><small>عدد المرات التي يُذكر فيها كل سفر في الدرس</small></div>` : '';
  const ppl = PPL.filter((p) => new RegExp(`(^|[\\s«"(،.؛:])${p.n}(?=$|[\\s»")،.؛:؟!])`).test(text)).map((p) => [p, (text.match(new RegExp(p.n, 'g')) || []).length]).sort((a, b) => b[1] - a[1]).slice(0, 8).map((x) => shown(x[0]));
  const faces = ppl.length ? `<div class="ep-ig"><h3>شخصيات في هذا الدرس</h3><div class="ep-faces">${ppl.map((p) => `<a href="../${p.href}" data-psheet="${p.id}"><img src="../${p.img}" alt="" loading="lazy"><span>${esc(p.n)}</span></a>`).join('')}</div></div>` : '';
  const M = MAPS_FOR[E.n] && mapPlate ? mapPlate(...MAPS_FOR[E.n]) : '';
  const map = M ? `<div class="ep-ig ep-mapig"><h3>على الخريطة</h3>${M}</div>` : '';
  return { html: bars || faces || map ? `<div class="ep-igs">${map}${faces || bars ? `<div class="ep-igr">${faces}${bars}</div>` : ''}</div>` : '', hero: ppl[0] && new RegExp(ppl[0].n).test(E.title) ? ppl[0] : null };
}

export function buildEpisodes({ write, page, related = () => [], people = [], mapPlate = null }) {
  PPL = people;
  const have = new Set(EPISODES.map((e) => e.n));
  const BACK = '<span class="arw" aria-hidden="true">→</span>', FWD = '<span class="arw" aria-hidden="true">←</span>';
  for (let n = 1; n <= TOTAL; n++) {
    const E = EPISODES.find((e) => e.n === n);
    SHOWN = new Map();
    const P = partOf(n);
    const prev = n > 1 ? n - 1 : 0, next = n < TOTAL ? n + 1 : 0;
    const navA = (k, cls, lab) => (k ? `<a class="${cls}" href="ep-${k}.html"><small>${lab}</small><b>${ar(k)}. ${esc(epTitle(k) || 'درس غير متاح')}</b></a>` : '<span></span>');
    const map = E ? `<nav class="ep-map" aria-label="أجزاء الدرس"><h2>في هذا الدرس</h2><ol>${E.secs.map((s, i) => `<li><a href="#s${i + 1}"><em>${ar(i + 1)}</em><span>${esc(s.h)}</span></a></li>`).join('')}</ol></nav>` : '';
    const body = E
      ? E.secs.map((s, i) => secHtml(s, i)).join('\n')
      : `<section class="ep-s"><p class="ep-p">نص هذا الدرس غير متوفر بعد. تابع إلى الدرس التالي.</p></section>`;
    const rel = related(n);
    const relHtml = rel.length ? `<aside class="ep-rel"><h2>صفحات مصوّرة لنفس الموضوع</h2><div>${rel.map(([id, t]) => `<a href="${id}.html">${esc(t)} ${IC.chev}</a>`).join('')}</div></aside>` : '';
    const IG = E ? infographics(E, mapPlate) : { html: '', hero: null };
    const nRefs = E ? new Set(E.secs.flatMap((s) => s.blocks.flatMap((B) => (B.list ? B.list.map((x) => x.t) : [B.p]))).flatMap(refsIn).map((r) => r.b.id + r.ch)).size : 0;
    const html = `<section class="ep-hero" style="--c:${P[4]}"><div class="in">
<div class="tx"><a class="back5" href="../overview.html">${BACK} كل الدروس</a>
<span class="ey"><i></i>${esc(P[2])}</span>
<h1>${esc(E ? E.title : 'درس غير متاح')}</h1>
<p class="meta"><span>الدرس ${ar(n)} من ${ar(TOTAL)}</span>${E ? `<span>${ar(E.secs.length)} أجزاء</span><span>نحو ${ar(E.mins)} دقيقة قراءة</span>${nRefs ? `<span>${ar(nRefs)} أصحاحاً مذكوراً</span>` : ''}` : ''}</p>
<div class="ep-series"><small>مكان هذا الدرس في السلسلة</small>${seriesStrip(n, 1)}</div></div>
${IG.hero ? `<img class="ph" src="../${IG.hero.img}" alt="">` : ''}
</div></section>
<div class="ep-w">
<aside class="ep-side">${map}</aside>
<div class="ep-main">
${E ? `<nav class="ep-road" aria-label="طريق الدرس"><h2>طريق الدرس</h2><ol>${E.secs.map((s2, i) => `<li><a href="#s${i + 1}" data-road="${i + 1}"><em>${ar(i + 1)}</em><span>${esc(s2.h)}</span></a></li>`).join('')}</ol></nav>
<div class="ep-here" aria-hidden="true"><span class="n"></span><span class="h"></span><span class="p"><i></i></span></div>` : ''}
${IG.html}
<div class="ep-body">${body}</div>
${relHtml}
<div class="ep-done" data-ep-done="${n}"><button type="button" class="ep-mark">${IC.check}<span>أنهيت هذا الدرس</span></button></div>
<nav class="ep-nav">${navA(prev, 'pv', BACK + ' السابق')}${navA(next, 'nx', 'التالي ' + FWD)}</nav>
</div></div>
${SHOWN.size ? sheetHtml('../') + sheetTemplates([...SHOWN.values()].map((x) => ({ p: x.person, img: '../' + x.img }))) : ''}`;
    write(`overview/ep-${n}.html`, page({ title: `${E ? E.title : 'الدرس ' + n} · الدرس ${ar(n)}`, depth: 1, nav: 'overview', body: html, cls: 'v3 v5hub eph', head: '<link rel="stylesheet" href="../assets/episodes.css">', after: '<script src="../assets/episodes.js" defer></script>' }));
  }
  return { have };
}
