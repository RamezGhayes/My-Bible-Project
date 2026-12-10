// Makes content/people/names.json: every named person of the Bible (STEPBible TIPNR, CC BY 4.0), with the Arabic
// spelling Van Dyck uses, all the verses that name them, and their family as TIPNR records it.
// Run: node tools/names/fetch.mjs && node tools/names/build.mjs
// Changes we make to TIPNR (as its licence asks us to note): English names replaced by the Van Dyck Arabic spelling
// found from the verses; people whose Arabic name cannot be found with confidence are left out (listed in the report);
// the @Brief/@Short/@Article texts are not used; refs are kept as OSIS ids.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from './parse.mjs';
import { loadBible, index, arabicFor, norm, plain, candWin } from './arabic.mjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const P = parse().filter((p) => /^(Male|Female)/.test(p.type));
const V = loadBible(), I = index(V);
const lex = new Map();
for (const p of P) for (const f of p.forms) { if (/Mentioned/.test(f.kind)) continue; const k = f.estrong.replace(/[A-Z]$/, ''); if (!lex.has(k)) lex.set(k, { word: f.word, refs: new Set() }); f.refs.forEach((r) => lex.get(k).refs.add(r)); }
for (const g of lex.values()) g.a = arabicFor(g.word, [...g.refs], I);
const inVerse = (name, r) => candWin(r, I).has(norm(name));
// hand corrections, each still checked: the name must be in at least one of the person's verses
const FIX = { 'Levi@Gen.29.34-Rev': 'لاوي', 'Zaccur@Num.13.4': 'زكور', 'Teman@Gen.36.11-Job': 'تيمان', 'Hori@Gen.14.6-1Ch': 'حوري', 'Anak@Num.13.22-Jdg': 'عناق', 'Ahoah@2Sa.23.9-1Ch': 'أخوخ', 'Anna@Luk.2.36': 'حنة' };
const DROP = new Set(['Nero@Php.4.22-2Ti', 'Amminadib@Sng.6.12', 'Aramitess@1Ch.7.14', 'Dinaite@Ezr.4.9', 'Haahashtari@1Ch.4.6', 'Pochereth-hazzebaim@Ezr.2.57-Neh']);
const out = [], dropped = [];
for (const p of P) {
  const forms = p.forms.filter((f) => !/Mentioned/.test(f.kind)).map((f) => ({ f, a: lex.get(f.estrong.replace(/[A-Z]$/, '')).a })).filter((x) => x.a);
  // the main name: the form TIPNR uses for the person (Jacob, not Israel), else the one used most
  const en = p.id.split('@')[0].replace(/_/g, ' ');
  const enOf = (x) => x.f.en.split(/[,;=]/)[0].trim();
  forms.sort((x, y) => (enOf(y) === en) - (enOf(x) === en) || (y.a.sim >= 0.5) - (x.a.sim >= 0.5) || y.f.refs.length - x.f.refs.length);
  const main = forms[0];
  if (!main) { dropped.push([p.id, 'no Arabic name found']); continue; }
  if (DROP.has(p.id)) { dropped.push([p.id, 'not a name in the Van Dyck text']); continue; }
  let name = main.a.surface;
  if (/^(هو|هي|هم|هذا|هذه|الذي|التي)$/.test(name)) { dropped.push([p.id, `«${name}» is not a name`]); continue; }
  if (FIX[p.id]) { name = FIX[p.id]; if (!p.refs.some((r) => inVerse(name, r))) throw new Error(`fix ${p.id}: ${name} not in its verses`); }
  // the name has to be in most of this person's own verses (catches a wrong pick, or a spelling Van Dyck uses only
  // for this person): if not, look again in this person's own verses alone, one verse either side
  const own = main.f.refs.filter((r) => V.has(r));
  let hit = own.filter((r) => inVerse(name, r)).length;
  if (!FIX[p.id] && own.length && hit / own.length < 0.5) {
    const mine = arabicFor(main.f.word, own, I, true);
    if (mine) { const h2 = own.filter((r) => inVerse(mine.surface, r)).length; if (h2 / own.length >= 0.5) { name = mine.surface; hit = h2; } }
  }
  if (/^ال/.test(name) && !/^الإسكندر$/.test(name)) { const bare = name.replace(/^ال/, ''); if (own.some((r) => inVerse(bare, r))) { name = bare; hit = own.filter((r) => inVerse(bare, r)).length || hit; } else { dropped.push([p.id, `only «${name}» (a clan or a description) in its verses`]); continue; } }
  if (!FIX[p.id] && own.length && hit / own.length < 0.5) { dropped.push([p.id, `«${name}» in ${hit}/${own.length} of its verses`]); continue; }
  const alt = [...new Set(forms.slice(1).filter((x) => x.a.sim >= 0.6 && (x.f.refs.length >= 2 || forms.length === 1)).map((x) => x.a.surface))].filter((s) => norm(s) !== norm(name));
  out.push({ id: p.id, n: name, alt, g: p.type.startsWith('F') ? 'f' : 'm', d: String(p.desc || '').trim(), tr: String(p.tribe || '').replace(/^>/, '').trim(), fa: p.father, mo: p.mother, sib: p.sib, part: p.part, kids: p.kids, refs: p.refs.filter((r) => V.has(r)) });
}
const ids = new Set(out.map((x) => x.id));
for (const x of out) for (const k of ['fa', 'mo']) if (x[k] && !ids.has(x[k])) x[k] = '';
for (const x of out) for (const k of ['sib', 'part', 'kids']) x[k] = x[k].filter((y) => ids.has(y));
const file = path.join(ROOT, 'content/people/names.json');
fs.writeFileSync(file, JSON.stringify({ source: 'STEPBible TIPNR (Tyndale House Cambridge), CC BY 4.0, https://github.com/STEPBible/STEPBible-Data, commit 5de0a47f35; Arabic names from the Van Dyck text by tools/names/build.mjs', people: out }));
fs.writeFileSync(path.join(ROOT, 'data/names/report.txt'), dropped.map((d) => d.join('\t')).join('\n'));
console.log('people', out.length, 'left out', dropped.length, 'file', (fs.statSync(file).size / 1024).toFixed(0) + ' KB');
