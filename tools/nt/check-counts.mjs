// Checks word-frequency claims in NT deep studies ("once in the NT", "seven times in the NT", "three times in Hebrews")
// against the SBLGNT lemma counts (MorphGNT in .gk/sblgnt). Prints every claim that does not match.
// Counts are of the SBLGNT text; NA28 can differ by one or two in a few words, the Textus Receptus by more.
//   node tools/nt/check-counts.mjs [slug ...] [--all]   (--all also prints the claims that match)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, books } from '../../src/lib.mjs';

const GK = path.join(ROOT, '.gk/sblgnt');
const NUM = { 61: 'Matt', 62: 'Mark', 63: 'Luke', 64: 'John', 65: 'Acts', 66: 'Rom', 67: '1Cor', 68: '2Cor', 69: 'Gal', 70: 'Eph', 71: 'Phil', 72: 'Col', 73: '1Thess', 74: '2Thess', 75: '1Tim', 76: '2Tim', 77: 'Titus', 78: 'Phlm', 79: 'Heb', 80: 'Jas', 81: '1Pet', 82: '2Pet', 83: '1John', 84: '2John', 85: '3John', 86: 'Jude', 87: 'Rev' };
const strip = (s) => s.normalize('NFD').replace(/\p{Mn}/gu, '').replace(/[^\p{L}]/gu, '').toLowerCase();
const cnt = {}; // lemma -> { book: n }
for (const f of fs.readdirSync(GK).filter((x) => /^\d\d-.*\.txt$/.test(x))) {
  const id = NUM[+f.slice(0, 2)];
  for (const l of fs.readFileSync(path.join(GK, f), 'utf8').split('\n')) { if (!l) continue; const lem = strip(l.split(' ')[6]); (cnt[lem] ||= {})[id] = (cnt[lem]?.[id] || 0) + 1; }
}
const EQUIV = { ελεεω: 'ελεαω', δεομαι: 'δεω', πετρωδης: 'πετρωδες', δει: 'δεω' };
const lemCount = (l, ids) => { const c = cnt[EQUIV[strip(l)] || strip(l)] || {}; return ids.reduce((a, id) => a + (c[id] || 0), 0); };
const PAUL = ['Rom', '1Cor', '2Cor', 'Gal', 'Eph', 'Phil', 'Col', '1Thess', '2Thess', '1Tim', '2Tim', 'Titus', 'Phlm'];
const ALL = Object.values(NUM);
const W = { 'مرة واحدة': 1, 'مرة': 1, 'مرتين': 2, 'مرتان': 2, 'ثلاث': 3, 'أربع': 4, 'خمس': 5, 'ست': 6, 'سبع': 7, 'ثماني': 8, 'ثمان': 8, 'تسع': 9, 'عشر': 10, 'إحدى عشرة': 11, 'اثنتي عشرة': 12 };
const en = (s) => s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
// book names as the studies write them
const BN = { 'متى': 'Matt', 'مرقس': 'Mark', 'لوقا': 'Luke', 'يوحنا': 'John', 'الأعمال': 'Acts', 'أعمال الرسل': 'Acts', 'رومية': 'Rom', 'العبرانيين': 'Heb', 'يعقوب': 'Jas', 'الرؤيا': 'Rev', 'غلاطية': 'Gal', 'أفسس': 'Eph', 'فيلبي': 'Phil', 'كولوسي': 'Col' };

const args = process.argv.slice(2);
const SHOW = args.includes('--all');
const only = args.filter((a) => !a.startsWith('--'));
let claims = 0, bad = 0;
for (const b of books.filter((x) => x.testament === 'nt' && (!only.length || only.includes(x.slug)))) {
  for (let n = 1; n <= b.chapters; n++) {
    const f = path.join(ROOT, 'content/books', b.slug, 'deep', n + '.mjs');
    if (!fs.existsSync(f)) continue;
    const D = (await import(pathToFileURL(f).href)).default;
    for (const V of D.verses || []) for (const w of V.words || []) {
      const d = en(w.d || '');
      const found = [];
      // "N مرات/مرة في العهد الجديد" or "مرة واحدة في العهد الجديد" / "لا تأتي في العهد الجديد إلا هنا"
      for (const m of d.matchAll(/(\d+|مرة واحدة|مرتين|مرتان|(?:ثلاث|أربع|خمس|ست|سبع|ثماني|ثمان|تسع|عشر))\s*(?:مرات|مرة)?\s*(?:فقط\s*)?في\s*(العهد الجديد|كل العهد الجديد|رسائل بولس|الرسالة|الإنجيل|السفر|متى|مرقس|لوقا|يوحنا|الأعمال|أعمال الرسل|رومية|العبرانيين|يعقوب|الرؤيا|غلاطية|أفسس|فيلبي|كولوسي)/g)) {
        const k = /^\d+$/.test(m[1]) ? +m[1] : W[m[1]];
        const sc = m[2];
        const ids = /العهد الجديد/.test(sc) ? ALL : sc === 'رسائل بولس' ? PAUL : /الرسالة|الإنجيل|السفر/.test(sc) ? [b.id] : [BN[sc]];
        found.push({ k, ids, txt: m[0] });
      }
      if (/لا (?:ت|ي)(?:أتي|رد|ستعمل|ظهر)[^.]{0,20}في العهد الجديد إلا هنا|الوحيدة في العهد الجديد/.test(d)) found.push({ k: 1, ids: ALL, txt: 'إلا هنا' });
      for (const c of found) {
        if (!c.k || c.ids.some((x) => !x)) continue;
        claims++;
        const real = lemCount(w.l || w.g, c.ids);
        const ok = real === c.k;
        if (!ok) bad++;
        if (!ok || SHOW) console.log(`${ok ? '✓' : '✗'} ${b.slug} ${n}:${V.r} ${w.l || w.g}: claim "${c.txt}" = ${c.k}, SBLGNT lemma count = ${real}`);
      }
    }
  }
}
console.log(`${claims} frequency claims checked, ${bad} do not match SBLGNT lemma counts`);
