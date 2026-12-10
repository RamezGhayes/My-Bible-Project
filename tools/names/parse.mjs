// Parses data/names/tipnr.txt (STEPBible TIPNR, CC BY 4.0) into plain records. Used by tools/names/build.mjs.
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
// TIPNR book abbreviations -> this site's OSIS ids
export const BK = { Gen: 'Gen', Exo: 'Exod', Lev: 'Lev', Num: 'Num', Deu: 'Deut', Jos: 'Josh', Jdg: 'Judg', Rut: 'Ruth', '1Sa': '1Sam', '2Sa': '2Sam', '1Ki': '1Kgs', '2Ki': '2Kgs', '1Ch': '1Chr', '2Ch': '2Chr', Ezr: 'Ezra', Neh: 'Neh', Est: 'Esth', Job: 'Job', Psa: 'Ps', Pro: 'Prov', Ecc: 'Eccl', Sng: 'Song', Isa: 'Isa', Jer: 'Jer', Lam: 'Lam', Ezk: 'Ezek', Dan: 'Dan', Hos: 'Hos', Jol: 'Joel', Amo: 'Amos', Oba: 'Obad', Jon: 'Jonah', Mic: 'Mic', Nam: 'Nah', Hab: 'Hab', Zep: 'Zeph', Hag: 'Hag', Zec: 'Zech', Mal: 'Mal', Mat: 'Matt', Mrk: 'Mark', Luk: 'Luke', Jhn: 'John', Act: 'Acts', Rom: 'Rom', '1Co': '1Cor', '2Co': '2Cor', Gal: 'Gal', Eph: 'Eph', Php: 'Phil', Col: 'Col', '1Th': '1Thess', '2Th': '2Thess', '1Ti': '1Tim', '2Ti': '2Tim', Tit: 'Titus', Phm: 'Phlm', Heb: 'Heb', Jas: 'Jas', '1Pe': '1Pet', '2Pe': '2Pet', '1Jn': '1John', '2Jn': '2John', '3Jn': '3John', Jud: 'Jude', Rev: 'Rev' };
const ref = (r) => { const m = /^(?:LXX\s*)?([1-3]?[A-Za-z]{2,3})\.(\d+)\.(\d+)[a-z]?$/.exec(r.trim()); return m && BK[m[1]] && !/^LXX/.test(r.trim()) ? `${BK[m[1]]}.${m[2]}.${m[3]}` : null; };
export function parse() {
  const lines = fs.readFileSync(path.join(ROOT, 'data/names/tipnr.txt'), 'utf8').split(/\r?\n/);
  const out = []; let cur = null, inPeople = false;
  for (const L of lines) {
    if (L.startsWith('$==========')) { cur = null; inPeople = /PERSON/.test(L); continue; }
    if (!inPeople) continue;
    const f = L.split('\t');
    if (!cur && /@/.test(f[0]) && /=/.test(f[0]) && f.length > 8 && !L.startsWith('–')) {
      const [uname, ustrong] = f[0].split('=');
      const type = (f[8] || '').trim();
      cur = { id: uname.trim(), ustrong: (ustrong || '').trim(), desc: f[1], parents: f[2], siblings: f[3], partners: f[4], offspring: f[5], tribe: f[6], type, forms: [], refs: [] };
      out.push(cur); continue;
    }
    if (cur && L.startsWith('–')) {
      const kind = f[0].replace(/^–\s*/, '').trim();
      if (kind === 'Total') continue; // abbreviated (5.1ff); the forms' own lists are complete
      const m = /«([^=]+)=(.+)/.exec(f[2] || '');
      const refs = [...new Set((f[4] || '').split(/;\s*/).map(ref).filter(Boolean))];
      if (m && refs.length) cur.forms.push({ kind, estrong: m[1].trim(), word: m[2].trim(), en: (f[3] || '').trim(), refs });
    }
  }
  const split = (s) => String(s || '').split(/,\s*|\s*\+\s*/).map((x) => x.trim()).filter((x) => x.includes('@'));
  for (const p of out) {
    const [fa, mo] = String(p.parents || '').split('+').map((x) => x.trim());
    p.father = fa && fa.includes('@') ? fa : ''; p.mother = mo && mo.includes('@') ? mo : '';
    p.sib = split(p.siblings); p.part = split(p.partners); p.kids = split(p.offspring);
    p.refs = [...new Set(p.forms.filter((x) => !/Mentioned/.test(x.kind)).flatMap((x) => x.refs))];
  }
  return out;
}
if (process.argv[1] && process.argv[1].endsWith('parse.mjs')) {
  const P = parse();
  const types = {}; P.forEach((p) => { types[p.type] = (types[p.type] || 0) + 1; });
  console.log(P.length, 'records', types);
  const named = P.filter((p) => /^(Male|Female)/.test(p.type) && p.forms.some((f) => !/Mentioned/.test(f.kind)));
  console.log('named people', named.length, 'with refs', named.filter((p) => p.refs.length).length);
  for (const id of ['Aaron@Exo.4.14-Heb', 'Abraham@Gen.11.26-1Pe']) { const p = P.find((x) => x.id === id); console.log(id, p && { refs: p.refs.length, forms: p.forms.map((f) => [f.kind, f.estrong, f.word, f.refs.length]), father: p.father, mother: p.mother, sib: p.sib, part: p.part, kids: p.kids }); }
}
