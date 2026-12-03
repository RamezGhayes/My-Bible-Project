// Fetch the public-domain commentaries for one book into data/sources, in exactly the format the build checks against.
//
//   node tools/sources/fetch.mjs <slug> [calvin,gill,kd,mhc] [--out <dir>] [--force]
//   e.g. node tools/sources/fetch.mjs hosea
//
// Sources (pinned to the commits these formats were verified against, 3 Dec 2026):
//   Calvin, Gill, Keil & Delitzsch: SOTW historical-commentary-resources, api/v3 structured snapshots (public domain:
//     Gill from HelloAO; Calvin and K&D from the CrossWire SWORD modules calvincommentaries and kd).
//   Matthew Henry: lyteword/mhenry-complete (the Complete Commentary, markdown, copied unchanged).
// The text is never edited: entries are joined in order with their verse range in brackets. Calvin and K&D drop the
// English translators' footnotes (so every word is the commentator's own). Existing files are never overwritten
// unless --force: they are what earlier voice entries were checked against.
// Verified: the output is identical to the files already in data/sources for Habakkuk, Joel, Nahum, Zephaniah, Malachi.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../..');
const SOTW = 'https://raw.githubusercontent.com/SOTW-Historical-Commentaries/historical-commentary-resources/d382a1e0fccfefe8bf5c00af613e7cadce1378ba/api/v3/snapshots';
const MHC = 'https://raw.githubusercontent.com/lyteword/mhenry-complete/fff64e68c59ee4597a2b451cbe4e207adc77148d';
const AUTHOR = { calvin: 'john-calvin', gill: 'john-gill', kd: 'keil-delitzsch' };
const TITLE = { gill: 'john-gill', kd: 'Keil and Delitzsch Biblical Commentary on the Old Testament' };
// our book slug -> [SOTW snapshot (without "structured-"), SOTW book code]
const BOOK = {
  "genesis": ["genesis-2026-11-03", "GEN"],
  "exodus": ["exodus-2026-11-03", "EXO"],
  "leviticus": ["leviticus-2026-11-03", "LEV"],
  "numbers": ["numbers-2026-11-03", "NUM"],
  "deuteronomy": ["deuteronomy-2026-11-04", "DEU"],
  "joshua": ["joshua-2026-11-04", "JOS"],
  "judges": ["judges-2026-11-05", "JDG"],
  "ruth": ["ruth-2026-11-05", "RUT"],
  "1-samuel": ["first-samuel-2026-11-05", "1SA"],
  "2-samuel": ["second-samuel-2026-11-05", "2SA"],
  "1-kings": ["first-kings-2026-11-06", "1KI"],
  "2-kings": ["second-kings-2026-11-06", "2KI"],
  "1-chronicles": ["first-chronicles-2026-11-06", "1CH"],
  "2-chronicles": ["second-chronicles-2026-11-06", "2CH"],
  "ezra": ["ezra-2026-11-06", "EZR"],
  "nehemiah": ["nehemiah-2026-11-06", "NEH"],
  "esther": ["esther-2026-11-06", "EST"],
  "job": ["job-2026-11-06", "JOB"],
  "psalms": ["psalms-2026-11-07", "PSA"],
  "proverbs": ["proverbs-2026-11-07", "PRO"],
  "ecclesiastes": ["ecclesiastes-2026-11-08", "ECC"],
  "song-of-songs": ["song-of-solomon-2026-11-08", "SNG"],
  "isaiah": ["isaiah-2026-11-09", "ISA"],
  "jeremiah": ["jeremiah-2026-11-09", "JER"],
  "lamentations": ["lamentations-2026-11-10", "LAM"],
  "ezekiel": ["ezekiel-2026-11-11", "EZK"],
  "daniel": ["daniel-2026-11-11", "DAN"],
  "hosea": ["hosea-2026-11-11", "HOS"],
  "joel": ["joel-2026-11-11", "JOL"],
  "amos": ["amos-2026-11-11", "AMO"],
  "obadiah": ["obadiah-2026-11-11", "OBA"],
  "jonah": ["jonah-2026-11-11", "JON"],
  "micah": ["micah-2026-11-11", "MIC"],
  "nahum": ["nahum-2026-11-11", "NAM"],
  "habakkuk": ["habakkuk-2026-11-11", "HAB"],
  "zephaniah": ["zephaniah-2026-11-11", "ZEP"],
  "haggai": ["haggai-2026-11-11", "HAG"],
  "zechariah": ["zechariah-2026-11-11", "ZEC"],
  "malachi": ["malachi-2026-11-11", "MAL"],
  "matthew": ["matthew-2026-11-11", "MAT"],
  "mark": ["mark-2026-11-12", "MRK"],
  "luke": ["luke-2026-11-12", "LUK"],
  "john": ["john-2026-11-12", "JHN"],
  "acts": ["acts-2026-11-12", "ACT"],
  "romans": ["romans-2026-11-12", "ROM"],
  "1-corinthians": ["1-corinthians-2026-11-12", "1CO"],
  "2-corinthians": ["second-corinthians-2026-11-12", "2CO"],
  "galatians": ["galatians-2026-11-12", "GAL"],
  "ephesians": ["ephesians-2026-11-13", "EPH"],
  "philippians": ["philippians-2026-11-13", "PHP"],
  "colossians": ["colossians-2026-11-14", "COL"],
  "1-thessalonians": ["first-thessalonians-2026-11-14", "1TH"],
  "2-thessalonians": ["second-thessalonians-2026-11-14", "2TH"],
  "1-timothy": ["first-timothy-2026-11-14", "1TI"],
  "2-timothy": ["second-timothy-2026-11-14", "2TI"],
  "titus": ["titus-2026-11-14", "TIT"],
  "philemon": ["philemon-2026-11-14", "PHM"],
  "hebrews": ["hebrews-2026-11-14", "HEB"],
  "james": ["james-2026-11-15", "JAS"],
  "1-peter": ["first-peter-2026-11-15", "1PE"],
  "2-peter": ["second-peter-2026-11-15", "2PE"],
  "1-john": ["first-john-2026-11-15", "1JN"],
  "2-john": ["second-john-2026-11-15", "2JN"],
  "3-john": ["third-john-2026-11-15", "3JN"],
  "jude": ["jude-2026-11-15", "JUD"],
  "revelation": ["revelation-2026-11-15", "REV"],};
// our slug -> lyteword volume folder (Matthew Henry)
const MVOL = (slug) => {
  const v = { 1: 'genesis exodus leviticus numbers deuteronomy', 2: 'joshua judges ruth 1-samuel 2-samuel 1-kings 2-kings 1-chronicles 2-chronicles ezra nehemiah esther', 3: 'job psalms proverbs ecclesiastes song-of-songs', 4: 'isaiah jeremiah lamentations ezekiel daniel hosea joel amos obadiah jonah micah nahum habakkuk zephaniah haggai zechariah malachi', 5: 'matthew mark luke john' };
  const n = Object.keys(v).find((k) => v[k].split(' ').includes(slug)) || '6';
  return `volume-${n}/${slug === 'song-of-songs' ? 'song-of-solomon' : slug}`;
};

// ---- conversion (same rules as the files already in the repo) ----
const osisPlain = (s, dropNotes) => {
  if (dropNotes) s = s.replace(/<note\b[^>]*>[\s\S]*?<\/note>/g, '');
  s = s.replace(/<title\b[^>]*>([\s\S]*?)<\/title>/g, '\n$1 \n');
  s = s.replace(/<(div|lb|milestone|p|l|lg)\b[^>]*\/?>/g, ' ');
  s = s.replace(/<[^>]+>/g, '');
  // HTML entities in the OSIS text become the characters they stand for (&amp; -> &)
  return s.replace(/&(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi, (m, x) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" })[x.toLowerCase()] ?? String.fromCodePoint(x[1] === 'x' || x[1] === 'X' ? parseInt(x.slice(2), 16) : +x.slice(1)));
};
const entryText = (e, dropNotes) => {
  if (e.content_parts && e.content_parts.length) return e.content_parts.join('\n');
  if (e.content_osis) return osisPlain(e.content_osis, dropNotes);
  return e.content_plain || '';
};
const rng = (e) => (e.start_verse === e.end_verse ? String(e.start_verse) : `${e.start_verse}-${e.end_verse}`);
const toMd = (d, k, slug, n) => {
  const out = [`# ${TITLE[k]} on ${slug} ${n}`, ''];
  for (const e of d.entries || []) { const t = entryText(e, k !== 'gill').trim(); if (t) out.push(`[${rng(e)}] ${t}\n`); }
  return out.length > 2 ? out.join('\n') : null;
};
const toCalvin = (d) => {
  const o = {};
  for (const e of d.entries || []) {
    const t = entryText(e, true).replace(/\s+/g, ' ').trim();
    if (!t) continue;
    const k = rng(e);
    o[k] = k in o ? o[k] + '\n' + t : t;
  }
  const keys = Object.keys(o);
  return keys.length ? '{\n' + keys.map((k) => JSON.stringify(k) + ': ' + JSON.stringify(o[k])).join(',\n') + '\n}' : null;
};

// ---- main ----
const args = process.argv.slice(2);
const flag = (f) => { const i = args.indexOf(f); return i < 0 ? null : args.splice(i, f === '--force' ? 1 : 2)[1] ?? true; };
const force = !!flag('--force'), outDir = flag('--out');
const [slug, which = 'calvin,gill,kd,mhc'] = args;
const books = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/books.json'), 'utf8'));
const b = (books.books || books).find((x) => x.slug === slug);
if (!b || !BOOK[slug]) { console.error(`unknown book slug "${slug}". Use the slugs in data/books.json (e.g. hosea, song-of-songs, 1-kings).`); process.exit(1); }
const [snap, code] = BOOK[slug];
const get = async (url) => { for (let i = 0; i < 3; i++) { try { const r = await fetch(url); if (r.status === 404) return null; if (r.ok) return await r.text(); } catch {} await new Promise((r) => setTimeout(r, 1500 * (i + 1))); } throw new Error('network error: ' + url); };
const report = {};
for (const k of which.split(',')) {
  if (k === 'kd' && b.testament === 'nt') continue; // Keil & Delitzsch is Old Testament only
  const dir = path.join(outDir || path.join(ROOT, 'data/sources'), k);
  fs.mkdirSync(dir, { recursive: true });
  const R = (report[k] = { written: [], kept: [], none: [] });
  for (let n = 1; n <= b.chapters; n++) {
    const file = path.join(dir, `${slug}-${n}.${k === 'calvin' ? 'json' : 'md'}`);
    if (fs.existsSync(file) && !force) { R.kept.push(n); continue; }
    let text = null;
    if (k === 'mhc') text = await get(`${MHC}/${MVOL(slug)}/${slug === 'psalms' ? 'psalm' : 'chapter'}-${n}.md`);
    else {
      const raw = await get(`${SOTW}/structured-${snap}/authors/${AUTHOR[k]}/${code}/${n}.json`);
      if (raw) { const d = JSON.parse(raw); text = k === 'calvin' ? toCalvin(d) : toMd(d, k, slug, n); }
    }
    if (text) { fs.writeFileSync(file, text); R.written.push(n); } else R.none.push(n);
  }
}
const span = (a) => (a.length ? a.join('،') : '-');
for (const [k, R] of Object.entries(report)) console.log(`${k.padEnd(6)} written: ${span(R.written)} | already there: ${span(R.kept)} | no text in source: ${span(R.none)}`);
console.log('A chapter with "no text in source" simply has no voice from that commentator (e.g. Calvin wrote nothing on Ezekiel 21-48). Do not look for another source.');
