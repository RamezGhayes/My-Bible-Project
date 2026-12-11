// Regenerates docs/nt/NT_PROGRESS.md from docs/nt/progress.json (the single source of truth for chapter status).
//   node tools/nt/progress.mjs            -> rewrite NT_PROGRESS.md
//   node tools/nt/progress.mjs init       -> create progress.json for all 260 NT chapters (only if missing)
//   node tools/nt/progress.mjs set matthew 1 "Revision in progress" "note"
import fs from 'node:fs'; import path from 'node:path';
import { ROOT, books } from '../../src/lib.mjs';
const F = path.join(ROOT, 'docs/nt/progress.json'), MD = path.join(ROOT, 'docs/nt/NT_PROGRESS.md');
export const STATUSES = ['Not audited', 'Audit completed', 'Research in progress', 'Revision in progress', 'Exegesis verified', 'References verified', 'Arabic editorial review completed', 'Technical validation completed', 'Approved'];
const NT = books.filter((b) => b.testament === 'nt');
const [cmd, ...a] = process.argv.slice(2);
if (cmd === 'init') {
  if (fs.existsSync(F)) { console.log('progress.json exists'); process.exit(0); }
  const P = { updated: new Date().toISOString().slice(0, 10), books: Object.fromEntries(NT.map((b) => [b.slug, { intro: { status: 'Not audited', note: '' }, chapters: Object.fromEntries(Array.from({ length: b.chapters }, (_, i) => [i + 1, { status: 'Not audited', screened: true, note: '' }])) }])) };
  fs.writeFileSync(F, JSON.stringify(P, null, 1));
}
const P = JSON.parse(fs.readFileSync(F, 'utf8'));
if (cmd === 'set') {
  const [slug, n, status, note] = a;
  if (!STATUSES.includes(status)) throw new Error('status must be one of: ' + STATUSES.join(' | '));
  const B = P.books[slug]; const row = n === 'intro' ? B.intro : B.chapters[n];
  row.status = status; if (note !== undefined) row.note = note; P.updated = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(F, JSON.stringify(P, null, 1));
}
const lvl = (s) => STATUSES.indexOf(s);
let out = `# NT Progress\n\nGenerated from \`docs/nt/progress.json\` by \`node tools/nt/progress.mjs\`. Last update: ${P.updated}.\n\nStatuses, in order: ${STATUSES.map((s, i) => `${i}. ${s}`).join(' · ')}.\n\nA chapter reaches a status only when the work it names was actually done; "Approved" is the user's decision, not the reviser's. "Screened" means the automated audit (\`tools/nt/audit.mjs\` and the check scripts) has measured the chapter; it is not a reading audit.\n\nNo overall percentage is given: the counts below are counts of chapters at each status, nothing more.\n\n## Summary\n\n| Book | Chapters | ${STATUSES.map((s, i) => i).join(' | ')} |\n|---|---|${STATUSES.map(() => '---').join('|')}|\n`;
for (const b of NT) { const C = Object.values(P.books[b.slug].chapters); out += `| ${b.slug} | ${C.length} | ${STATUSES.map((s) => C.filter((c) => c.status === s).length || '').join(' | ')} |\n`; }
for (const b of NT) {
  const B = P.books[b.slug];
  const touched = lvl(B.intro.status) > 0 || Object.values(B.chapters).some((c) => lvl(c.status) > 0 || c.note);
  out += `\n## ${b.slug}\n\n`;
  if (!touched) { out += `Introduction and all ${b.chapters} chapters: Not audited (screened).\n`; continue; }
  out += `| Unit | Status | Notes |\n|---|---|---|\n| Introduction | ${B.intro.status} | ${B.intro.note || ''} |\n`;
  for (const [n, c] of Object.entries(B.chapters)) out += `| ${n} | ${c.status} | ${c.note || ''} |\n`;
}
fs.writeFileSync(MD, out);
console.log('NT_PROGRESS.md written');
