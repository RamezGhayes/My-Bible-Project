// NT audit: measures every New Testament book and chapter study and flags patterns that need review.
// It measures; it does not judge truth. Findings feed docs/nt/NT_QUALITY_AUDIT.md.
//   node tools/nt/audit.mjs            -> table per book (stdout) + tools/nt/audit.json
//   node tools/nt/audit.mjs matthew    -> table per chapter for one book
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, books, bible } from '../../src/lib.mjs';

const NT = books.filter((b) => b.testament === 'nt');
const one = process.argv[2];
const load = async (f) => (fs.existsSync(f) ? (await import(pathToFileURL(f).href + '?t=' + Date.now())).default : null);
const txt = (x) => JSON.stringify(x ?? '');
const count = (s, re) => (s.match(re) || []).length;

// Patterns worth a human look (not errors by themselves).
const P = {
  confession: /وستمنستر|هايدلبر[جغك]|البلجيكي|دورت|الهلفيتي|الهلفتي/g,
  confessionRef: /(وستمنستر|هايدلبر[جغك]|البلجيكي|دورت|الهلفيتي)[^.،]{0,40}?(الفصل|السؤال|البند|المادة|الرأس|البند|سؤال|فصل|[0-9٠-٩]+)/g,
  textcrit: /مخطوط|القراءة الأقدم|أقدم المخطوطات|النص النقدي|الطبعات النقدية|نساخ/g,
  grammar: /أوريست|اسم فاعل|اسم مفعول|المبني للمجهول|المضارع|التام|حالة الجر|حالة النصب|حالة الرفع|أداة التعريف|جملة شرط|شرطية|صيغة الأمر|حرف الجر|المصدر|ἵνα|ὥστε|γάρ|οὖν/g,
  modern: /كارسون|فرانس|بيل\b|بيلي|شراينر|مو\b|دوغلاس مو|هاجنر|بلومبرج|ليون موريس|موريس|أوزبورن|ترنر|ثيسلتون|في\b|جوردون في|هيوز|لين|بوك|مارشال|بروس|دن\b|رايت|هايز|بلومبرغ|كيلي|ويزرنجتون|بولي|أوبراين|جارلاند/g,
  overconfident: /بلا شك|دون شك|قطعاً|يجمع العلماء|كل العلماء|يتفق الجميع|يتفق كل|بالتأكيد/g,
  strongs: /سترونج|Strong|G\d{3,4}\b/g,
  rootFallacy: /أصل الكلمة|حرفياً تعني|حرفيا تعني|مشتقة من|تتكون من مقطعين|الأصل الحرفي/g,
  emdash: /—/g,
};

function measureDeep(D, verseCount) {
  if (!D) return null;
  const V = D.verses || [];
  const covered = new Set();
  V.forEach((v) => String(v.r).split(/[;,]/).forEach((p) => { const [a, z] = p.trim().split(/[-–]/).map(Number); for (let i = a; i <= (z || a); i++) covered.add(i); }));
  const notes = V.flatMap((v) => v.notes || []);
  const words = V.flatMap((v) => v.words || []);
  const all = txt(D);
  return {
    verses: verseCount,
    covered: covered.size,
    singleVerseCards: V.filter((v) => !/[-–,;]/.test(String(v.r))).length,
    cards: V.length,
    noteChars: notes.join('').length,
    greek: words.length,
    greekWithParse: words.filter((w) => w.p && w.p.length > 6).length,
    views: V.reduce((a, v) => a + (v.views?.length || 0), 0),
    extras: V.filter((v) => v.extra).length,
    ot: (D.ot || []).length,
    theology: (D.theology || []).length,
    theoReformed: (D.theology || []).filter((t) => t.reformed).length,
    history: (D.history || []).length,
    issues: (D.issues || []).length,
    issueViews: (D.issues || []).reduce((a, x) => a + (x.views?.length || 0), 0),
    further: (D.further || []).length,
    background: (D.background || []).length,
    chars: all.length,
    confession: count(all, P.confession),
    confessionRef: count(all, P.confessionRef),
    textcrit: count(all, P.textcrit),
    grammar: count(all, P.grammar),
    modern: count(all, P.modern),
    overconfident: count(all, P.overconfident),
    strongs: count(all, P.strongs),
    rootFallacy: count(all, P.rootFallacy),
    emdash: count(all, P.emdash),
  };
}

const rows = [];
for (const b of NT) {
  if (one && b.slug !== one) continue;
  const dir = path.join(ROOT, 'content/books', b.slug);
  const intro = fs.existsSync(path.join(dir, 'intro.mjs')) ? fs.readFileSync(path.join(dir, 'intro.mjs'), 'utf8') : '';
  for (let n = 1; n <= b.chapters; n++) {
    const vc = bible(b.id).chapters[n - 1].verses.length;
    const S = await load(path.join(dir, 'chapters', n + '.mjs'));
    const D = await load(path.join(dir, 'deep', n + '.mjs'));
    const X = await load(path.join(dir, 'voices', n + '.mjs'));
    const d = measureDeep(D, vc) || {};
    rows.push({
      book: b.slug, id: b.id, n, verses: vc,
      study: S ? txt(S).length : 0,
      hard: S?.hard?.length || 0,
      studyVoices: S?.voices?.length || 0,
      otQuotes: S?.otQuotes?.length || 0,
      voices: Array.isArray(X) ? X.length : 0,
      voiceKinds: Array.isArray(X) ? [...new Set(X.map((v) => v.k))].join('+') : '',
      introChars: intro.length,
      ...Object.fromEntries(Object.entries(d).map(([k, v]) => ['d_' + k, v])),
    });
  }
}

// Per-book aggregation, normalised per verse so short and long books compare fairly.
const agg = {};
for (const r of rows) {
  const a = (agg[r.book] ||= { book: r.book, chapters: 0, verses: 0, introChars: r.introChars, sums: {}, voiceKinds: new Set(), uncovered: 0 });
  a.chapters++; a.verses += r.verses;
  for (const [k, v] of Object.entries(r)) if (typeof v === 'number' && !['n', 'introChars'].includes(k)) a.sums[k] = (a.sums[k] || 0) + v;
  r.voiceKinds.split('+').filter(Boolean).forEach((k) => a.voiceKinds.add(k));
  if (r.d_covered < r.verses) a.uncovered += r.verses - r.d_covered;
}
const per = (a, k) => (a.sums[k] || 0) / a.verses;
const B = Object.values(agg).map((a) => ({
  book: a.book, chapters: a.chapters, verses: a.verses, introK: Math.round(a.introChars / 1000),
  deepCharsPerVerse: Math.round(per(a, 'd_chars')),
  noteCharsPerVerse: Math.round(per(a, 'd_noteChars')),
  greekPerVerse: +per(a, 'd_greek').toFixed(2),
  singleVerseShare: +((a.sums.d_singleVerseCards || 0) / Math.max(1, a.sums.d_cards || 1)).toFixed(2),
  viewsPer10v: +(per(a, 'd_views') * 10).toFixed(2),
  issuesPerCh: +((a.sums.d_issues || 0) / a.chapters).toFixed(1),
  issueViewsPerCh: +((a.sums.d_issueViews || 0) / a.chapters).toFixed(1),
  otPerCh: +((a.sums.d_ot || 0) / a.chapters).toFixed(1),
  theoReformedPerCh: +((a.sums.d_theoReformed || 0) / a.chapters).toFixed(1),
  confessionPerCh: +((a.sums.d_confession || 0) / a.chapters).toFixed(1),
  confessionRefPerCh: +((a.sums.d_confessionRef || 0) / a.chapters).toFixed(1),
  textcritPerCh: +((a.sums.d_textcrit || 0) / a.chapters).toFixed(1),
  grammarPer10v: +(per(a, 'd_grammar') * 10).toFixed(2),
  modernNamesPerCh: +((a.sums.d_modern || 0) / a.chapters).toFixed(1),
  overconfident: a.sums.d_overconfident || 0,
  strongs: a.sums.d_strongs || 0,
  rootFallacy: a.sums.d_rootFallacy || 0,
  emdash: a.sums.d_emdash || 0,
  hardPerCh: +((a.sums.hard || 0) / a.chapters).toFixed(1),
  voicesPerCh: +((a.sums.voices || 0) / a.chapters).toFixed(1),
  voiceKinds: [...a.voiceKinds].join('+') || 'none',
  uncoveredVerses: a.uncovered,
}));

// Composite depth score (0-100): relative to the best NT book on each measure. A screening aid only.
const KEYS = { noteCharsPerVerse: 3, greekPerVerse: 2, viewsPer10v: 1, issueViewsPerCh: 1, otPerCh: 1, theoReformedPerCh: 1, textcritPerCh: 1, grammarPer10v: 2, voicesPerCh: 1, singleVerseShare: 1 };
const max = Object.fromEntries(Object.keys(KEYS).map((k) => [k, Math.max(...B.map((x) => x[k])) || 1]));
const W = Object.values(KEYS).reduce((a, b) => a + b, 0);
B.forEach((x) => { x.score = Math.round((100 * Object.entries(KEYS).reduce((s, [k, w]) => s + w * Math.min(1, x[k] / max[k]), 0)) / W); });

if (one) {
  console.table(rows.map((r) => ({ n: r.n, v: r.verses, cov: r.d_covered, cards: r.d_cards, notesK: Math.round(r.d_noteChars / 1000), gk: r.d_greek, views: r.d_views, ot: r.d_ot, iss: r.d_issues, hist: r.d_history, conf: r.d_confession, confRef: r.d_confessionRef, tc: r.d_textcrit, gram: r.d_grammar, modern: r.d_modern, over: r.d_overconfident, root: r.d_rootFallacy, vox: r.voices })));
} else {
  console.table(B.sort((a, b) => b.score - a.score).map(({ voiceKinds, ...x }) => x));
}
fs.writeFileSync(path.join(ROOT, 'tools/nt/audit.json'), JSON.stringify({ generated: new Date().toISOString().slice(0, 10), books: B, chapters: rows }, null, 1));
