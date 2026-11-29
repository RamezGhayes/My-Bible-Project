// «نظرة عامة على الكتاب المقدس»: the 74 episodes, each a page with its own title and its own content, as said in the episode,
// laid out in sections with a map of the episode, numbered steps and the place of the episode in the whole series.
// Source: data/sources/overview-episodes.txt (the episode transcripts). Parsed at build time.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, ar, esc } from '../lib.mjs';
import { IC } from './ui.mjs';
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

// ---------- parsing ----------
const clean = (s) => s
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
      title = title.replace(/^نظرة عامة على الكتاب المقدس\s*\([٠-٩0-9]+\)\s*-\s*/, '').trim();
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
  if (secs[0] && !secs[0].h) secs[0].h = 'مقدمة الحلقة';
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
  return h;
};
const listHtml = (nodes, depth = 0) => {
  const ordered = nodes.every((x) => x.ordered);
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
export const seriesStrip = (cur, d, read = true) => `<div class="ep-strip" role="img" aria-label="الحلقة ${ar(cur || 0)} من ${ar(TOTAL)}">${Array.from({ length: TOTAL }, (_, i) => {
  const n = i + 1, P = partOf(n);
  return `<a href="${d ? '' : 'overview/'}ep-${n}.html" style="--c:${P[4]}"${n === cur ? ' class="on" aria-current="page"' : ''} data-ep="${n}" title="${ar(n)}"></a>`;
}).join('')}</div>`;

export const EPISODES = parse();
export const epTitle = (n) => (EPISODES.find((e) => e.n === n) || {}).title;

export function buildEpisodes({ write, page, related = () => [] }) {
  const have = new Set(EPISODES.map((e) => e.n));
  const BACK = '<span class="arw" aria-hidden="true">→</span>', FWD = '<span class="arw" aria-hidden="true">←</span>';
  for (let n = 1; n <= TOTAL; n++) {
    const E = EPISODES.find((e) => e.n === n);
    const P = partOf(n);
    const prev = n > 1 ? n - 1 : 0, next = n < TOTAL ? n + 1 : 0;
    const navA = (k, cls, lab) => (k ? `<a class="${cls}" href="ep-${k}.html"><small>${lab}</small><b>${ar(k)}. ${esc(epTitle(k) || 'حلقة غير متاحة')}</b></a>` : '<span></span>');
    const map = E ? `<nav class="ep-map" aria-label="خريطة الحلقة"><h2>${IC.time} خريطة الحلقة <small>${ar(E.secs.length)} أجزاء · نحو ${ar(E.mins)} دقيقة قراءة</small></h2><ol>${E.secs.map((s, i) => `<li><a href="#s${i + 1}"><em>${ar(i + 1)}</em><span>${esc(s.h)}</span></a></li>`).join('')}</ol></nav>` : '';
    const body = E
      ? E.secs.map((s, i) => `<section class="ep-s" id="s${i + 1}"><header><em>${ar(i + 1)}</em><div>${s.kicker ? `<small>${esc(s.kicker)}</small>` : ''}<h2>${esc(s.h)}</h2></div></header>${s.blocks.map(blockHtml).join('\n')}</section>`).join('\n')
      : `<section class="ep-s"><p class="ep-p">نص هذه الحلقة غير متوفر بعد. تابع إلى الحلقة التالية.</p></section>`;
    const rel = related(n);
    const relHtml = rel.length ? `<aside class="ep-rel"><h2>صفحات مصوّرة لنفس الموضوع</h2><div>${rel.map(([id, t]) => `<a href="${id}.html">${esc(t)} ${IC.chev}</a>`).join('')}</div></aside>` : '';
    const html = `<section class="ep-hero" style="--c:${P[4]}"><div class="in">
<a class="back5 lt" href="../overview.html">${BACK} العودة إلى كل الحلقات</a>
<span class="ey">${esc(P[2])} · الحلقة ${ar(n)} من ${ar(TOTAL)}</span>
<h1>${esc(E ? E.title : 'حلقة غير متاحة')}</h1>
${seriesStrip(n, 1)}
</div></section>
<div class="ep-w">
${map}
<div class="ep-body">${body}</div>
${relHtml}
<div class="ep-done" data-ep-done="${n}"><button type="button" class="ep-mark">${IC.check}<span>أنهيت هذه الحلقة</span></button></div>
<nav class="ep-nav">${navA(prev, 'pv', BACK + ' السابقة')}${navA(next, 'nx', 'التالية ' + FWD)}</nav>
</div>`;
    write(`overview/ep-${n}.html`, page({ title: `${E ? E.title : 'الحلقة ' + n} · الحلقة ${ar(n)}`, depth: 1, nav: 'overview', body: html, cls: 'v3 v5hub eph', head: '<link rel="stylesheet" href="../assets/episodes.css">', after: '<script src="../assets/episodes.js" defer></script>' }));
  }
  return { have };
}
