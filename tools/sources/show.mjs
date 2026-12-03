// Print only what the commentators say on a few verses, so a session never loads a whole source file.
// (One chapter of Keil & Delitzsch can be 100 KB; Hosea 1 from all four commentators is about 250 KB.)
//
//   node tools/sources/show.mjs <slug> <chapter> <verses> [calvin,mhc,gill,kd] [--max 5000] [--page 2]
//   node tools/sources/show.mjs hosea 1 2-3            # everything on Hosea 1:2-3, each commentator capped at 5000 chars
//   node tools/sources/show.mjs hosea 1 2-3 kd --page 2 # the next 5000 chars of Keil & Delitzsch on those verses
//   node tools/sources/show.mjs hosea 1 list            # only the list of passages and their sizes (start here)
//
// The words are printed exactly as in data/sources, so a phrase copied from here passes check-basis.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../..');
const args = process.argv.slice(2);
const opt = (f, d) => { const i = args.indexOf(f); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return +v; };
const MAX = opt('--max', 5000), PAGE = opt('--page', 1);
const [slug, ch, verses, which = 'calvin,mhc,gill,kd'] = args;
if (!slug || !ch || !verses) { console.error('usage: node tools/sources/show.mjs <slug> <chapter> <verses|list> [calvin,mhc,gill,kd] [--max N] [--page N]'); process.exit(1); }
const span = (r) => { const [a, b = a] = String(r).split('-').map(Number); return [a, b]; };
const [v1, v2] = verses === 'list' ? [0, 999] : span(verses);
const hits = ([a, b]) => a <= v2 && b >= v1;

// Split each source into passages: [range, text]
function passages(k) {
  const f = path.join(ROOT, 'data/sources', k, `${slug}-${ch}.${k === 'calvin' ? 'json' : 'md'}`);
  if (!fs.existsSync(f)) return null;
  const raw = fs.readFileSync(f, 'utf8');
  if (k === 'calvin') return Object.entries(JSON.parse(raw)).map(([r, t]) => [span(r), r, t]);
  if (k === 'mhc') {
    // Matthew Henry: "## Title (date)" sections; each quotes its verses first, numbered in superscript (> **²** ...).
    const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    const body = raw.replace(/^---[\s\S]*?---\s*/, '');
    return body.split(/\n(?=## )/).filter((p) => p.trim()).map((p) => {
      const ns = [...p.matchAll(/\*\*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\*\*/g)].map((m) => +[...m[1]].map((c) => SUP.indexOf(c)).join(''));
      const r = ns.length ? [Math.min(...ns), Math.max(...ns)] : [0, 999];
      return [r, ns.length ? (r[0] === r[1] ? `${r[0]}` : `${r[0]}-${r[1]}`) : 'intro', p.trim()];
    });
  }
  return raw.split(/\n(?=\[\d+(?:-\d+)?\] )/).filter((p) => /^\[\d/.test(p)).map((p) => { const m = p.match(/^\[(\d+)(?:-(\d+))?\] /); return [[+m[1], +(m[2] || m[1])], m[2] ? `${m[1]}-${m[2]}` : m[1], p.slice(m[0].length).trim()]; });
}

const NAME = { calvin: 'Calvin', mhc: 'Matthew Henry', gill: 'Gill', kd: 'Keil & Delitzsch' };
for (const k of which.split(',')) {
  const P = passages(k);
  if (!P) { console.log(`\n===== ${NAME[k]}: no source file (run: node tools/sources/fetch.mjs ${slug})`); continue; }
  if (verses === 'list') { console.log(`\n===== ${NAME[k]} ${slug} ${ch}: ${P.length} passages`); console.log(P.map(([, r, t]) => `[${r}] ${t.length} chars`).join(' · ')); continue; }
  const sel = P.filter(([r, lab]) => (lab === 'intro' ? v1 === 1 : hits(r))); // a chapter introduction comes with verse 1
  const text = sel.map(([, r, t]) => `[${r}] ${t}`).join('\n\n');
  const from = (PAGE - 1) * MAX, part = text.slice(from, from + MAX);
  const pages = Math.max(1, Math.ceil(text.length / MAX));
  console.log(`\n===== ${NAME[k]} on ${slug} ${ch}:${verses} · page ${PAGE}/${pages} (${text.length} chars)${pages > PAGE ? ` · more: --page ${PAGE + 1}` : ''}`);
  console.log(part || '(nothing on these verses)');
}
