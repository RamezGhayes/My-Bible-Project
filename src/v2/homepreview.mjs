// Homepage design concepts A, B and C (MODERN EDITORIAL: WARM MINIMALISM), for review before approval.
// Written to preview/home-a.html, home-b.html, home-c.html: noindex, not in the sitemap, not linked from the site
// except through the preview switcher on these pages. All content comes from the project's existing data.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, config, books, bookById, ar, esc, md, refLabel, parseRef, verses, shortName } from '../lib.mjs';
import { LI, button, clip, firstSentences, chWord } from './ui.mjs';

const T_NAME = { ot: 'العهد القديم', nt: 'العهد الجديد' };
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const arDate = (d) => { const [y, m, dd] = d.split('-').map(Number); return `${ar(dd)} ${MONTHS[m - 1]} ${ar(y)}`; };
const vref = (r) => { const p = parseRef(r); return `book/${p.book.slug}/${p.ch}.html${p.vs ? '#v' + p.vs : ''}`; };

export function buildHomePreviews(ctx) {
  const { write, page, content, studiedCount, isFull, PLANS, TOPICS, GROUPS, EXPLAINERS, xChips, glyph, explainHref, PEOPLE, PIMG, MAPS, GLOSSARY, eras, libCount, RECENT, DIST } = ctx;
  const U = '../';
  // ---------- real numbers ----------
  const N = {
    books: 66,
    studied: books.reduce((n, b) => n + studiedCount(b), 0),
    full: books.filter(isFull).length,
    topics: TOPICS.length,
    wcf: TOPICS.filter((t) => t.wcf).length || 33,
    plans: PLANS.length,
    people: PEOPLE.list.length,
    glossary: GLOSSARY.length,
    eras: eras.length,
    maps: MAPS.length,
    explain: EXPLAINERS.length,
    lib: libCount,
  };
  for (const r of RECENT) if (!fs.existsSync(path.join(DIST, r.href))) throw new Error('content/recent.mjs: no page ' + r.href);
  // ---------- shared pieces ----------
  const RES = [
    { k: 'read', href: 'bible.html', icon: 'bible', t: 'قراءة الكتاب المقدس', d: 'الأسفار الستة والستون بنص فاندايك الكامل.', meta: `${ar(N.books)} سفراً` },
    { k: 'study', href: 'bible.html#studied', icon: 'bookMarked', t: 'دراسات الأسفار', d: 'مقدمة لكل سفر، وخلوة ودراسة متعمقة لكل أصحاح مدروس.', meta: `${ar(N.studied)} أصحاحاً مدروساً` },
    { k: 'topics', href: 'topics.html', icon: 'studies', t: 'الموضوعات اللاهوتية', d: 'العقائد الكتابية على ترتيب إقرار إيمان وستمنستر.', meta: `${ar(N.topics)} موضوعاً` },
    { k: 'plans', href: 'plans.html', icon: 'calendar', t: 'خطط القراءة', d: 'أصحاح كل يوم في نحو عشرين دقيقة: اقرأ، وافهم، وصلِّ.', meta: `${ar(N.plans)} خطط` },
    { k: 'people', href: 'people.html', icon: 'users', t: 'الشخصيات الكتابية', d: 'من هو، وأين يظهر، وكيف ترتبط قصته بالمسيح.', meta: `${ar(N.people)} شخصية` },
    { k: 'dict', href: 'glossary.html', icon: 'dict', t: 'القاموس', d: 'كلمات فاندايك الصعبة، بتعريف من مصدر موثوق.', meta: `${ar(N.glossary)} كلمة` },
    { k: 'time', href: 'journey.html', icon: 'timeline', t: 'الخط الزمني', d: 'تاريخ الفداء من الخليقة إلى السماء الجديدة.', meta: `${ar(N.eras)} مرحلة` },
    { k: 'geo', href: 'maps.html', icon: 'map', t: 'الجغرافيا والخرائط', d: 'الرحلات والأماكن، محطة بعد محطة.', meta: `${ar(N.maps)} خرائط` },
    { k: 'lib', href: 'library.html', icon: 'library', t: 'المكتبة اللاهوتية', d: 'كل عمل ذُكر في الدراسات، مع الإقرارات الإيمانية.', meta: `${ar(N.lib)} عملاً` },
  ];
  const resLink = (r) => U + r.href;
  // featured passage: the site verse (Psalm 63:1-2), verse by verse, without the psalm title
  const fv = verses(config.verseRef).map((v, i) => ({ n: v.number, t: i === 0 ? v.text.replace(/^مَزْمُورٌ[^،.]*?يَهُوذَا\s+/, '') : v.text }));
  const fvRef = refLabel(config.verseRef);
  const passage = (cls = '') => `<figure class="m-passage ${cls}"><figcaption class="m-passage-h"><span>مقطع مختار</span><span>${esc(fvRef)}</span></figcaption><blockquote class="m-scripture">${fv.map((v) => `<span class="m-v"><sup>${ar(v.n)}</sup>${esc(v.t)}</span> `).join('')}</blockquote><a class="m-link" href="${U}${vref(config.verseRef)}">اقرأ المزمور ${ar(parseRef(config.verseRef).ch)} كاملاً ${LI('chevL')}</a></figure>`;
  // featured study: the newest complete book in content/recent.mjs that has an introduction
  const fsr = RECENT.find((r) => /^book\/[a-z0-9-]+\.html$/.test(r.href) && content[books.find((b) => r.href === `book/${b.slug}.html`)?.id]?.intro);
  const fsb = books.find((b) => fsr && fsr.href === `book/${b.slug}.html`);
  const FI = fsb ? content[fsb.id].intro : null;
  const fsFacts = FI ? FI.facts.slice(0, 3) : [];
  const recentList = (cls = '') => `<ol class="m-recent ${cls}">${RECENT.map((r) => `<li><a href="${U}${r.href}"><span class="m-recent-k"><span class="m-badge">${esc(r.kind)}</span><time datetime="${r.date}">${arDate(r.date)}</time></span><b>${esc(r.t)}</b><span>${esc(r.d)}</span></a></li>`).join('')}</ol>`;
  const tpick = ['scripture', 'god', 'christ-mediator', 'justification', 'covenant', 'sanctification'].map((id) => TOPICS.find((t) => t.id === id)).filter(Boolean);
  const topicCard = (t) => `<a class="m-card m-topic" href="${U}topics/${t.id}.html"><small>${esc(GROUPS[t.group] || 'موضوع')}</small><b>${esc(t.ar)}</b><span>${esc(clip(t.short, 96))}</span></a>`;
  const startPlan = PLANS.find((P) => P.id === 'start') || PLANS[0];
  const planCard = (P, cls = '') => `<a class="m-card m-plan ${cls}" href="${U}plans/${P.id}.html" data-plan="${P.id}" data-days="${P.days.length}"><span class="m-plan-top"><span class="m-badge">${ar(P.days.length)} ${P.days.length > 10 ? 'يوماً' : 'أيام'}</span><small data-plan-state></small></span><b>${esc(P.t)}</b><span>${esc(P.sub)}</span><span class="m-bar" aria-hidden="true"><i data-plan-bar></i></span></a>`;
  // verse of the day (concept C): key verses of the days in the "start", "psalms" and "john" plans; the page picks one by date
  const KV = [];
  for (const P of PLANS.filter((p) => ['start', 'psalms', 'john'].includes(p.id))) for (const d of P.days) {
    const [bid, n] = d.split('.'); const S = content[bid]?.chapters[+n]; const r = S && [].concat(S.keyVerse || [])[0];
    if (!r) continue; try { const p = parseRef(r); if (!p.vs) continue; const t = verses(r).map((v) => v.text).join(' '); if (t.length > 320) continue; if (!KV.some((x) => x.r === r)) KV.push({ r, l: refLabel(r), t, h: vref(r), c: `${shortName(p.book)} ${ar(p.ch)}` }); } catch {}
  }
  const footer = `<footer class="m-foot"><div class="m-foot-brand"><b>${esc(config.nameAr)}</b><span>${esc(config.description)}</span></div><nav aria-label="روابط التذييل">${[['bible.html', 'الكتاب المقدس'], ['plans.html', 'الخلوة والقراءة'], ['explore.html', 'استكشف'], ['topics.html', 'الموضوعات'], ['library.html', 'المكتبة'], ['search.html', 'البحث']].map(([h, t]) => `<a href="${U}${h}">${t}</a>`).join('')}</nav><p>النص الكتابي: ${esc(config.bibleVersion)}.</p></footer>`;
  const switcher = (cur) => `<nav class="m-switch" aria-label="التبديل بين تصميمات الرئيسية"><span>معاينة الرئيسية</span>${[['a', 'أ', 'مكتبة تحريرية'], ['b', 'ب', 'منصة دراسة'], ['c', 'ج', 'تجربة قراءة']].map(([k, l, t]) => `<a href="home-${k}.html"${k === cur ? ' aria-current="page"' : ''} title="${t}"><b>${l}</b><span>${t}</span></a>`).join('')}<a class="m-switch-cur" href="${U}index.html">الحالية</a></nav>`;
  const head = '<meta name="robots" content="noindex, nofollow">';
  const ctas = `${button('اقرأ الكتاب المقدس', U + 'bible.html', { icon: 'bible', kind: 'primary' })}${button('ابدأ دراسة الكتاب', U + 'overview.html', { icon: 'bookMarked', kind: 'secondary' })}`;
  const out = (k, title, body, cls) => write(`preview/home-${k}.html`, page({ title: `معاينة الرئيسية ${title}`, depth: 1, nav: 'home', body: body + footer + switcher(k), cls: `mhome ${cls}`, theme: 'modern', head, homeHref: `preview/home-${k}.html`, trail: [['معاينة الرئيسية'], [title]], after: `<script>window.HP=${JSON.stringify({ kv: KV, books: Object.fromEntries(books.map((b) => [b.id, [b.name, b.slug, b.chapters]])), plans: Object.fromEntries(PLANS.map((P) => [P.id, [P.t, P.days.length, P.days]])) }).replace(/</g, '\\u003c')};</script><script src="${U}assets/homepreview.js" defer></script>` }));

  // =====================================================================
  // CONCEPT A: EDITORIAL LIBRARY
  // =====================================================================
  const bookIndex = ['ot', 'nt'].map((t) => {
    const list = books.filter((b) => b.testament === t);
    const groups = [...new Set(list.map((b) => b.groupName))];
    return `<div class="a-bi"><h3>${T_NAME[t]} <small>${ar(list.length)} سفراً</small></h3>${groups.map((g) => `<div class="a-bi-g"><h4>${esc(g)}</h4><p>${list.filter((b) => b.groupName === g).map((b) => `<a href="${U}book/${b.slug}.html"${studiedCount(b) ? ' class="has"' : ''}>${esc(shortName(b))}<small>${ar(b.chapters)}</small></a>`).join('')}</p></div>`).join('')}</div>`;
  }).join('');
  const idxGroups = [['اقرأ', ['read', 'plans', 'study']], ['ادرس', ['topics', 'dict', 'lib']], ['استكشف', ['people', 'time', 'geo']]];
  const A = `
<section class="a-hero" aria-labelledby="a-h">
  <div class="a-hero-tx">
    <p class="m-eyebrow">دراسة الكتاب المقدس من منظور مُصلَح</p>
    <h1 id="a-h" class="m-display">الكتاب المقدس، سفراً بعد سفر وأصحاحاً بعد أصحاح</h1>
    <p class="m-lead">النص الكامل بترجمة فاندايك، ومعه مقدمة لكل سفر، وخلوة ودراسة متعمقة لكل أصحاح مدروس، وخرائط وشروح مصوّرة، من منظور مُصلَح.</p>
    <div class="m-actions">${ctas}</div>
    <dl class="a-stats">${[[N.books, 'سفراً بالنص الكامل'], [N.studied, 'أصحاحاً مدروساً'], [N.topics, 'موضوعاً لاهوتياً'], [N.glossary, 'كلمة في القاموس']].map(([n, l]) => `<div><dd>${ar(n)}</dd><dt>${l}</dt></div>`).join('')}</dl>
  </div>
  ${passage('a-passage')}
</section>

<section class="m-sec" aria-labelledby="a-idx">
  <header class="m-sechead"><h2 id="a-idx">فهرس الموقع</h2><p>كل ما في الموقع في ثلاثة أبواب.</p></header>
  <div class="a-index">${idxGroups.map(([g, ks]) => `<div class="a-index-col"><h3>${g}</h3><ul>${ks.map((k) => RES.find((r) => r.k === k)).map((r) => `<li><a href="${resLink(r)}"><span class="a-index-t">${LI(r.icon)}<b>${r.t}</b><small>${r.meta}</small></span><span class="a-index-d">${r.d}</span></a></li>`).join('')}</ul></div>`).join('')}</div>
</section>

<section class="m-sec a-feature" aria-labelledby="a-fs">
  <header class="m-sechead"><h2 id="a-fs">مختارات</h2><p>آخر ما أُضيف إلى الموقع، ودراسة مختارة منه.</p></header>
  <div class="a-feature-grid">
    ${FI ? `<article class="m-card a-study"><p class="m-eyebrow">دراسة مختارة · ${esc(fsr.kind)}</p><h3><a href="${U}${fsr.href}">${esc(FI.title || fsb.name)}</a></h3><p class="a-study-sum">${md(firstSentences(FI.summary, 260))}</p>
    <dl class="a-facts">${fsFacts.map((f) => `<div><dt>${md(f.k)}</dt><dd>${md(clip(f.v, 110))}</dd></div>`).join('')}</dl>
    <div class="m-actions">${button('افتح السفر', U + fsr.href, { kind: 'primary' })}${button('مقدمة السفر', `${U}book/${fsb.slug}/about.html`, { kind: 'outline' })}</div></article>` : ''}
    <div class="a-recent"><h3 class="m-minih">${LI('clock')}أحدث الإضافات</h3>${recentList()}</div>
  </div>
</section>

<section class="m-sec" aria-labelledby="a-bk">
  <header class="m-sechead"><h2 id="a-bk">الأسفار الستة والستون</h2><p>الأسفار المكتوبة بالأخضر عليها دراسة. الرقم عدد الأصحاحات.</p><a class="m-more" href="${U}bible.html">مكتبة الأسفار ${LI('chevL')}</a></header>
  <div class="a-books">${bookIndex}</div>
</section>

<section class="m-sec" aria-labelledby="a-tp">
  <header class="m-sechead"><h2 id="a-tp">موضوعات على ترتيب إقرار وستمنستر</h2><p>كل موضوع يبدأ من النص، ويتتبع الفكرة حتى المسيح.</p><a class="m-more" href="${U}topics.html">كل الموضوعات ${LI('chevL')}</a></header>
  <div class="m-grid3">${tpick.map(topicCard).join('')}</div>
</section>`;
  out('a', 'أ: مكتبة تحريرية', A, 'concept-a');

  // =====================================================================
  // CONCEPT B: MODERN STUDY PLATFORM
  // =====================================================================
  const exCards = EXPLAINERS.map((x) => `<a class="m-card b-x" href="${U}${explainHref(x, 0)}"><span class="b-x-k">${esc(shortName(bookById[x.book]))} · شرح مصوّر</span><b>${esc(x.title)}</b><span>${esc(x.sub)}</span></a>`).join('');
  const mapCards = MAPS.map((m) => `<a class="m-card b-x" href="${U}maps/${m.id}.html"><span class="b-x-k">${esc(shortName(bookById[m.book]))} · خريطة</span><b>${esc(m.title)}</b><span>${esc(m.sub)}</span></a>`).join('');
  const B = `
<section class="b-top" aria-labelledby="b-h">
  <div class="b-intro">
    <p class="m-eyebrow" data-greet>مرحباً بك</p>
    <h1 id="b-h" class="m-h1">ماذا تريد أن تدرس اليوم؟</h1>
    <button type="button" class="b-search" data-search>${LI('search')}<span>ابحث عن سفر، أو شاهد مثل يو ٣: ١٦، أو شخصية، أو كلمة في نص الكتاب</span><kbd>/</kbd></button>
    <p class="b-try"><span>جرّب:</span>${[['يو ٣: ١٦', 'search.html?q=' + encodeURIComponent('يو ٣: ١٦')], ['يوم الكفارة', 'search.html?q=' + encodeURIComponent('يوم الكفارة')], ['إبراهيم', 'search.html?q=' + encodeURIComponent('إبراهيم')], ['التبرير', 'search.html?q=' + encodeURIComponent('التبرير')]].map(([t, h]) => `<a href="${U}${h}">${t}</a>`).join('')}</p>
    <div class="m-actions">${ctas}</div>
  </div>
  <dl class="b-stats">${[[N.books, 'سفراً', 'bible'], [N.studied, 'أصحاحاً مدروساً', 'bookMarked'], [N.full, 'سفراً بدراسة كاملة', 'checkCircle'], [N.plans, 'خطط قراءة', 'calendar']].map(([n, l, i]) => `<div>${LI(i)}<dd>${ar(n)}</dd><dt>${l}</dt></div>`).join('')}</dl>
</section>

<section class="m-sec b-row3" aria-label="قراءتك">
  <div class="m-card b-cont" data-cont>
    <h2 class="m-minih">${LI('history')}تابع من حيث توقفت</h2>
    <div data-cont-body><p class="m-muted">لم تفتح أي أصحاح بعد على هذا الجهاز. ابدأ من التكوين، أو اختر خطة قراءة.</p><a class="m-btn m-btn-outline" href="${U}book/genesis/1.html">ابدأ من التكوين ١</a></div>
  </div>
  <div class="m-card b-plan" data-active-plan data-default="${startPlan.id}">
    <h2 class="m-minih">${LI('calendar')}خطة القراءة</h2>
    <b data-ap-t>${esc(startPlan.t)}</b><span data-ap-s>${esc(startPlan.sub)}</span>
    <span class="m-bar"><i data-ap-bar></i></span><small data-ap-n>${ar(startPlan.days.length)} أيام · لم تبدأ بعد</small>
    <a class="m-btn m-btn-primary" data-ap-go href="${U}plans/${startPlan.id}/1.html">ابدأ اليوم الأول</a>
  </div>
  <div class="m-card b-verse">
    <h2 class="m-minih">${LI('quote')}مقطع مختار</h2>
    <blockquote class="m-scripture">${esc(fv.map((v) => v.t).join(' '))}</blockquote>
    <a class="m-link" href="${U}${vref(config.verseRef)}">${esc(fvRef)} ${LI('chevL')}</a>
  </div>
</section>

<section class="m-sec" aria-labelledby="b-q">
  <header class="m-sechead"><h2 id="b-q">الوصول السريع</h2><p>أقسام الموقع الرئيسية، وما في كل قسم.</p></header>
  <div class="b-quick">${RES.map((r) => `<a class="m-card b-q" href="${resLink(r)}"><span class="b-q-ic">${LI(r.icon)}</span><span class="b-q-tx"><b>${r.t}</b><small>${r.meta}</small></span>${LI('chevL', 'b-q-go')}</a>`).join('')}</div>
</section>

<section class="m-sec" aria-labelledby="b-f">
  <header class="m-sechead"><h2 id="b-f">دراسات مميزة</h2><p>اختر نوع الدراسة.</p></header>
  <div class="m-tabs" role="tablist" aria-label="نوع الدراسة"><button type="button" role="tab" id="bt1" aria-controls="bp1" aria-selected="true">شروح مصوّرة <small>${ar(N.explain)}</small></button><button type="button" role="tab" id="bt2" aria-controls="bp2" aria-selected="false" tabindex="-1">موضوعات لاهوتية <small>${ar(tpick.length)}</small></button><button type="button" role="tab" id="bt3" aria-controls="bp3" aria-selected="false" tabindex="-1">خرائط <small>${ar(N.maps)}</small></button></div>
  <div class="m-grid4" role="tabpanel" id="bp1" aria-labelledby="bt1">${exCards}</div>
  <div class="m-grid3" role="tabpanel" id="bp2" aria-labelledby="bt2" hidden>${tpick.map(topicCard).join('')}</div>
  <div class="m-grid3" role="tabpanel" id="bp3" aria-labelledby="bt3" hidden>${mapCards}</div>
</section>

<section class="m-sec b-two" aria-label="أحدث الإضافات وخطط القراءة">
  <div><header class="m-sechead"><h2>أحدث الإضافات</h2></header>${recentList('b-recent')}</div>
  <div><header class="m-sechead"><h2>خطط القراءة</h2><a class="m-more" href="${U}plans.html">كل الخطط ${LI('chevL')}</a></header><div class="b-plans">${PLANS.slice(0, 6).map((P) => planCard(P)).join('')}</div></div>
</section>`;
  out('b', 'ب: منصة دراسة', B, 'concept-b');

  // =====================================================================
  // CONCEPT C: PREMIUM READING EXPERIENCE
  // =====================================================================
  const kv0 = KV[0];
  const sd = startPlan.days[0]; const [sb, sn] = sd.split('.'); const SB = bookById[sb]; const SS = content[sb].chapters[+sn];
  const excerpt = verses(`${sb}.${sn}.1-${Math.min(5, SB.verses[+sn - 1])}`);
  const studies = [
    fsr && FI ? { k: 'سفر كامل', t: FI.title || fsb.name, d: firstSentences(FI.summary, 120), h: fsr.href } : null,
    { k: 'دراسة متعمقة', t: 'راعوث ١', d: RECENT.find((r) => r.href === 'book/ruth/1-study.html')?.d, h: 'book/ruth/1-study.html' },
    tpick[3] ? { k: 'موضوع لاهوتي', t: tpick[3].ar, d: clip(tpick[3].short, 120), h: `topics/${tpick[3].id}.html` } : null,
    EXPLAINERS[1] ? { k: 'شرح مصوّر', t: EXPLAINERS[1].title, d: EXPLAINERS[1].sub, h: explainHref(EXPLAINERS[1], 0) } : null,
  ].filter(Boolean);
  const C = `
<section class="c-hero" aria-labelledby="c-h">
  <p class="c-date"><span data-today></span><span class="c-dot" aria-hidden="true"></span><span>آية اليوم</span></p>
  <h1 id="c-h" class="sr">آية اليوم</h1>
  <figure class="c-verse" data-kv>
    <blockquote class="m-scripture" data-kv-t>${esc(kv0.t)}</blockquote>
    <figcaption><a href="${U}${kv0.h}" data-kv-a><span data-kv-l>${esc(kv0.l)}</span> · اقرأ ${esc(kv0.c)} ${LI('chevL')}</a></figcaption>
  </figure>
  <div class="m-actions">${ctas}</div>
  <p class="c-progress" data-progress hidden><span class="m-bar"><i data-progress-bar></i></span><small data-progress-t></small></p>
</section>

<section class="m-sec c-today" aria-labelledby="c-t">
  <header class="m-sechead"><h2 id="c-t">قراءتك اليوم</h2><p data-today-sub>${esc(startPlan.t)} · اليوم الأول من ${ar(startPlan.days.length)}</p></header>
  <article class="m-card c-read" data-today-card>
    <p class="m-eyebrow" data-today-eb>${esc(SB.name)} ${ar(sn)} · ${md(SS.title)}</p>
    <div class="m-scripture c-excerpt" data-today-x>${excerpt.map((v) => `<span class="m-v"><sup>${ar(v.number)}</sup>${esc(v.text)}</span> `).join('')}</div>
    <p class="c-where" data-today-x>${esc(firstSentences(SS.where, 140))}</p>
    <div class="m-actions"><a class="m-btn m-btn-primary" data-today-go href="${U}plans/${startPlan.id}/1.html">${LI('sun')}<span>ابدأ خلوة اليوم</span></a><a class="m-btn m-btn-outline" data-today-ch href="${U}book/${SB.slug}/${sn}.html">اقرأ الأصحاح كاملاً</a></div>
  </article>
</section>

<section class="m-sec" aria-labelledby="c-p">
  <header class="m-sechead"><h2 id="c-p">خطط القراءة</h2><p>اختر خطة واحدة وابدأ. تقدّمك يُحفظ على هذا الجهاز.</p><a class="m-more" href="${U}plans.html">كل الخطط ${LI('chevL')}</a></header>
  <div class="c-plans">${PLANS.map((P) => `<a class="c-plan" href="${U}plans/${P.id}.html" data-plan="${P.id}" data-days="${P.days.length}"><span class="c-plan-t"><b>${esc(P.t)}</b><small>${esc(P.sub)}</small></span><span class="c-plan-p"><span class="m-bar"><i data-plan-bar></i></span><small data-plan-state>${ar(P.days.length)} ${P.days.length > 10 ? 'يوماً' : 'أيام'}</small></span></a>`).join('')}</div>
</section>

<section class="m-sec" aria-labelledby="c-s">
  <header class="m-sechead"><h2 id="c-s">دراسات مختارة</h2><p>للقراءة على مهل.</p></header>
  <div class="c-studies">${studies.map((x) => `<a class="c-study" href="${U}${x.h}"><small>${esc(x.k)}</small><b>${esc(x.t)}</b><span>${esc(x.d || '')}</span></a>`).join('')}</div>
</section>

<section class="m-sec c-more" aria-labelledby="c-m">
  <header class="m-sechead"><h2 id="c-m">للتعمق</h2></header>
  <ul class="c-links">${RES.filter((r) => ['topics', 'people', 'dict', 'time', 'geo', 'lib'].includes(r.k)).map((r) => `<li><a href="${resLink(r)}">${LI(r.icon)}<b>${r.t}</b><small>${r.meta}</small></a></li>`).join('')}</ul>
</section>`;
  out('c', 'ج: تجربة قراءة', C, 'concept-c');
}
