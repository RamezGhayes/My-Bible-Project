// Checks that confession references in NT studies point to a paragraph that exists, and prints its subject
// so a reader can judge whether it fits the claim. Needs tools/nt/setup.sh.
//   node tools/nt/check-confessions.mjs                 -> summary for all NT books (invalid references listed)
//   node tools/nt/check-confessions.mjs matthew --list  -> every reference in the book with the paragraph's subject
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, books } from '../../src/lib.mjs';
import { get } from './conf.mjs';

const args = process.argv.slice(2);
const LIST = args.includes('--list');
const only = args.filter((a) => !a.startsWith('--'));
const NT = books.filter((b) => b.testament === 'nt' && (!only.length || only.includes(b.slug)));
const en = (s) => s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const N = '(\\d{1,3})(?!\\d)';
// name group, then optional (year), then chapter and paragraph or question number.
const RX = [
  ['wlc', new RegExp(`(?:أصول الإيمان|كتاب أصول الإيمان|التعليم المسيحي|وستمنستر)[^.»\\n]{0,25}?(?:الكبرى|الكبير|المطول|المطوّل)[^.»\\n]{0,30}?(?:السؤال|سؤال|س)\\s*${N}`, 'g')],
  ['wsc', new RegExp(`(?:أصول الإيمان|كتاب أصول الإيمان|التعليم المسيحي|وستمنستر)[^.»\\n]{0,25}?(?:المختصرة|المختصر)[^.»\\n]{0,30}?(?:السؤال|سؤال|س)\\s*${N}`, 'g')],
  ['hc', new RegExp(`هايدلبر[جغك][^.»\\n]{0,30}?(?:السؤال|سؤال|س|يوم الرب)\\s*${N}`, 'g')],
  ['bc', new RegExp(`(?:الإقرار|الاعتراف) البلجيكي[^.»\\n]{0,30}?(?:المادة|البند|الفصل)\\s*${N}`, 'g')],
  ['wcf', new RegExp(`(?:إقرار|اعتراف) (?:إيمان )?وستمنستر(?:\\s*\\(1647\\))?[^.»\\n\\d]{0,14}?(?:الفصل|الفصلان|الفصول|\\()\\s*${N}(?:\\s*[،:,]\\s*(?:البند|البندان|البنود|بند)?\\s*${N})?`, 'g')],
];
const SIZE = { wlc: 196, wsc: 107, hc: 129, bc: 37 };
let total = 0, bad = 0;
const byBook = {};
for (const b of NT) {
  const dir = path.join(ROOT, 'content/books', b.slug);
  const files = ['intro.mjs', ...['chapters', 'deep', 'voices'].flatMap((d) => (fs.existsSync(path.join(dir, d)) ? fs.readdirSync(path.join(dir, d)).map((f) => d + '/' + f) : []))];
  for (const f of files) {
    const s = en(fs.readFileSync(path.join(dir, f), 'utf8'));
    for (const [k, re] of RX) {
      for (const m of s.matchAll(re)) {
        total++; byBook[b.slug] = (byBook[b.slug] || 0) + 1;
        const a = m[1], p = m[2];
        let r = null;
        if (SIZE[k]) r = +a <= SIZE[k] ? get(k, a) : null;
        else if (/الفصول|الفصلان/.test(m[0])) r = get(k, a) && (!p || get(k, p)) ? get(k, a) : null;
        else r = p ? get(k, `${a}.${p}`) : get(k, a);
        const ctx = s.slice(Math.max(0, m.index - 90), m.index + m[0].length + 40).replace(/\s+/g, ' ');
        if (!r) { bad++; console.log(`✗ ${b.slug}/${f}: ${k} ${a}${p ? '.' + p : ''} does not exist  …${ctx}…`); }
        else if (LIST) console.log(`• ${b.slug}/${f}: ${k.toUpperCase()} ${a}${p ? '.' + p : ''} = ${r.title.slice(0, 70)} | ${r.text.slice(0, 110).replace(/\s+/g, ' ')}\n    …${ctx}…`);
      }
    }
  }
}
console.log(`${total} confession references checked in ${NT.length} books, ${bad} point to a paragraph that does not exist`);
if (!LIST) console.log(Object.entries(byBook).map(([k, v]) => `${k} ${v}`).join(' · '));
process.exitCode = bad ? 1 : 0;
