// usage: node tools/nt/conf.mjs wcf 8.2 | wlc 45 | wsc 21 | hc 1 | bc 21 | dort 2.8 | shc 11 [| wcf 8]  -> exact public-domain text
// Source: .gk/creeds (Creeds.json, pinned; Westminster Standards 1647 text). Dort: head 1, 2, 3 (=III/IV), 5; article n, or rn for a rejection of errors.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const C = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../.gk/creeds/creeds');
const F = { wcf: 'westminster_confession_of_faith', wlc: 'westminster_larger_catechism', wsc: 'westminster_shorter_catechism', hc: 'heidelberg_catechism', bc: 'belgic_confession_of_faith', dort: 'canons_of_dort', shc: 'second_helvetic_confession' };
export const load = (k) => JSON.parse(fs.readFileSync(path.join(C, F[k] + '.json'), 'utf8')).Data;
export function get(k, ref) {
  const D = load(k); const [a, b] = String(ref).split('.');
  if (k === 'wlc' || k === 'wsc' || k === 'hc') { const q = D.find((x) => +x.Number === +a); return q && { title: `Q${q.Number}. ${q.Question}`, text: q.Answer }; }
  if (k === 'bc') { const x = D.find((y) => +y.Article === +a); return x && { title: `Art. ${x.Article}. ${x.Title}`, text: x.Content }; }
  const ch = k === 'dort' ? D[{ 1: 0, 2: 1, 3: 2, 4: 2, 5: 3 }[a]] : D.find((x) => +x.Chapter === +a); if (!ch) return null;
  if (!b) return { title: `${a}. ${ch.Title}`, text: ch.Sections.map((s) => `[${s.Section}] ${s.Content}`).join('\n') };
  const key = k === 'dort' ? (/^r/i.test(b) ? 'R' + b.slice(1) : 'A' + b) : b;
  const s = ch.Sections.find((x) => String(x.Section) === key || (k !== 'dort' && +x.Section === +b)); return s && { title: `${a}.${b} (${ch.Title})`, text: s.Content };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const a = process.argv.slice(2);
  for (let i = 0; i < a.length; i += 2) { const r = get(a[i], a[i + 1]); console.log(r ? `== ${a[i].toUpperCase()} ${r.title}\n${r.text}\n` : `== ${a[i]} ${a[i + 1]}: NOT FOUND\n`); }
}
