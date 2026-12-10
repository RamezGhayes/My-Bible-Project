// «أطلس الشخصيات» (atlas.html): every named person of the Bible on one huge map you move and zoom like a map.
// People: content/people/names.json (STEPBible TIPNR, CC BY 4.0, with the Van Dyck Arabic names; tools/names/).
// Right to left = the order of the story (nine eras); each person sits in the era of their first appearance, and inside
// the era, earlier appearances sit higher. Links:
//   family    parents, brothers and sisters, husbands and wives as TIPNR records them, kept only where one verse names both
//   m/t/c/e   content/people/relations.mjs: marriage, teacher and disciple, conflict, an event (each checked against its verse)
//   together  two people named in the same verse (verses that name six people or fewer)
// Nothing here is typed from memory: names, roles and events come from the studies, the profiles and the two files above.
import { ar } from '../lib.mjs';
import { bioOf } from './atlas-bio.mjs';

export const ERAS = [
  ['البدايات', 'تك 1–10'], ['الآباء', 'تك 11–50، أيوب'], ['مصر والخروج', 'خر – تث'], ['الأرض والقضاة', 'يش – را'],
  ['المملكة', '1صم – 1مل 11، أخ'], ['الأنبياء والسبي', '1مل 12 – 2مل، الأنبياء'], ['العودة', 'عز – أس، حج – ملا'],
  ['سلاسل الأنساب', 'أسماء لا تأتي إلا في 1أخ 1–9'], ['حياة المسيح', 'الأناجيل'], ['الكنيسة الأولى', 'أع – رؤ']
];
const eraOf = (id, n) => {
  if (id === 'Gen') return n <= 10 ? 0 : 1;
  if (id === 'Job') return 1;
  if (['Exod', 'Lev', 'Num', 'Deut'].includes(id)) return 2;
  if (['Josh', 'Judg', 'Ruth'].includes(id)) return 3;
  if (['1Sam', '2Sam', '1Chr', 'Ps', 'Prov', 'Eccl', 'Song'].includes(id)) return 4;
  if (id === '1Kgs') return n <= 11 ? 4 : 5;
  if (id === '2Chr') return n <= 9 ? 4 : 5;
  if (['Ezra', 'Neh', 'Esth', 'Hag', 'Zech', 'Mal'].includes(id)) return 6;
  if (['Matt', 'Mark', 'Luke', 'John'].includes(id)) return 8;
  if (['2Kgs', 'Isa', 'Jer', 'Lam', 'Ezek', 'Dan', 'Hos', 'Joel', 'Amos', 'Obad', 'Jonah', 'Mic', 'Nah', 'Hab', 'Zeph'].includes(id)) return 5;
  return 9;
};
// genealogies name people long before or after their own story: place a person by the first verse outside them
const GENEALOGY = (r) => /^(1Chr\.[1-9]\.|Ruth\.4\.(1[7-9]|2[0-2])$|Matt\.1\.|Luke\.3\.(2[3-9]|3\d)$)/.test(r);
// entries of the studies' people lists that are not one person: groups, places, nations, idols and figures of speech
const NOT_PERSON = /^(جميع|جماعة|بيت |بنو |بني |سبط|سبي |شعوب|عائلة|عائلات|رؤوس|رعاة|نصف|حكماء|من |مدبرو|أقطاب|أنبياء|بقية|مشايخ|سكان|ساكنة|خدام|حلفاء|قوي |جبابرة|قديسو|زمرة|بائسو|فقراء|محبو|جيش|أمة|أسباط|جبال|مجد |بنت |عذراء|غصن|إسرائيل|يهوذا الخائنة|يشورون|ولي الدم|شاهد الزور|أخوك|أخو الزوج|صاحب البيت|صاحب الدين|مثل ابن إنسان|داود عبدي|عبدي داود|داود ملكهم|يعقوب عبدي)/;
const NOT_PERSON_EXACT = new Set(['أورشليم', 'سدوم', 'صور', 'صيدون', 'أشور', 'موآب', 'أدوم', 'دمشق', 'عيلام', 'بيل', 'كموش', 'تموز', 'عماليق', 'سعير الحوري', 'أهولة', 'أهوليبة', 'جوج', 'غلام شاول', 'عم شاول', 'جميع السامعين', 'من يلاقيه']);
// the same person under two names in the studies (checked by hand: same person, same story)
const SAME = {
  'ot:يشوع بن نون': 'ot:يشوع', 'ot:كالب بن يفنة': 'ot:كالب', 'ot:كالب بن يفنة القنزي': 'ot:كالب', 'ot:مريم': 'ot:مريم أخت موسى',
  'ot:نبوخذراصر ملك بابل': 'ot:نبوخذنصر', 'ot:نبوخذناصر ملك بابل': 'ot:نبوخذنصر', 'ot:نبوخذراصر': 'ot:نبوخذنصر', 'ot:إرميا النبي': 'ot:إرميا',
  'ot:بلعام بن بعور': 'ot:بلعام', 'ot:بالاق بن صفور': 'ot:بالاق', 'ot:سيحون ملك الأموريين': 'ot:سيحون', 'ot:فينحاس بن ألعازار': 'ot:فينحاس', 'ot:فينحاس بن العازار': 'ot:فينحاس',
  'ot:ألعازار بن هارون': 'ot:ألعازار', 'ot:ألعازار الكاهن': 'ot:ألعازار', 'ot:صادوق الكاهن': 'ot:صادوق بن أخيطوب', 'ot:أخيتوفل': 'ot:أخيتوفل الجيلوني',
  'ot:زربابل بن شألتيئيل': 'ot:زربابل', 'ot:يهوشع بن يهوصادق': 'ot:يشوع بن يوصاداق', 'ot:يهوشع الكاهن العظيم': 'ot:يشوع بن يوصاداق',
  'ot:يهوياكين': 'ot:يهوياكين بن يهوياقيم', 'ot:يهوياكين ملك يهوذا': 'ot:يهوياكين بن يهوياقيم', 'ot:يكنيا بن يهوياقيم': 'ot:يهوياكين بن يهوياقيم', 'ot:كنياهو بن يهوياقيم': 'ot:يهوياكين بن يهوياقيم',
  'ot:صدقيا ملك يهوذا': 'ot:صدقيا بن يوشيا', 'ot:صدقيا': 'ot:صدقيا بن يوشيا', 'ot:يوشيا': 'ot:يوشيا بن آمون', 'ot:يهوياقيم': 'ot:يهوياقيم بن يوشيا',
  'ot:إيليا النبي': 'ot:إيليا التشبي', 'nt:إيليا': 'ot:إيليا التشبي', 'ot:كورش': 'ot:كورش ملك فارس', 'ot:داريوس الملك': 'ot:داريوس', 'ot:يربعام الثاني': 'ot:يربعام بن يوآش',
  'ot:يونان': 'ot:يونان بن أمتاي', 'ot:ياهو': 'ot:ياهو بن نمشي', 'ot:نبوزرادان رئيس الشرط': 'ot:نبوزرادان', 'ot:جدليا بن أخيقام بن شافان': 'ot:جدليا بن أخيقام',
  'ot:يوناداب بن ركاب': 'ot:يهوناداب بن ركاب', 'ot:دانيآل': 'ot:دانيال', 'ot:باروخ بن زباي': 'ot:باروخ بن زباي', 'ot:يربعل': 'ot:جدعون', 'ot:فلطيئيل بن لايش': 'ot:فلطي بن لايش'
};
const norm = (s) => String(s).replace(/[ً-ْٰـ]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
// every named person of the Bible (content/people/names.json, from STEPBible TIPNR, Arabic names from Van Dyck),
// with the studies' people cards merged in where they are the same person (same name, same chapters)
export function atlasData({ names, list, hasPage, imgOf, hrefOf, treeLinks, relations, extra, books, verseText, refLabel }) {
  const order = new Map(books.map((b, i) => [b.id, i]));
  const bookOf = new Map(books.map((b) => [b.id, b]));
  const san = (id) => id.replace(/[^A-Za-z0-9.-]/g, '_');
  const pos = (r) => { const m = /^([1-3]?[A-Za-z]+)\.(\d+)\.(\d+)$/.exec(r); return order.get(m[1]) * 1e6 + +m[2] * 1000 + +m[3]; };
  const chOf = (r) => r.replace(/\.\d+$/, '');
  const N = new Map(), alias = new Map();
  // 1. the names list
  const tid = new Map();
  for (const p of names.people) {
    const refs = p.refs.slice().sort((a, b) => pos(a) - pos(b)); if (!refs.length) continue;
    const at = refs.find((r) => !GENEALOGY(r)), only1Chr = !at && refs.every((r) => /^1Chr\./.test(r));
    const [bk, c] = (at || refs[0]).split('.');
    const n = { id: san(p.id), tip: p.id, name: p.n, alt: p.alt, g: p.g, refs, era: only1Chr ? 7 : eraOf(bk, +c), ord: pos(at || refs[0]) / 1e3, c: refs.length, fam: p };
    N.set(n.id, n); tid.set(p.id, n.id);
  }
  const byName = new Map();
  for (const n of N.values()) for (const nm of [n.name, ...n.alt]) { const k = norm(nm); if (!byName.has(k)) byName.set(k, []); byName.get(k).push(n); }
  // 2. the studies' people: the same person when the name matches and they share chapters; else a node of their own
  const people = list.filter((p) => hasPage(p) && !NOT_PERSON.test(String(p.prof ? p.prof.n : p.label).trim()) && !NOT_PERSON_EXACT.has(String(p.prof ? p.prof.n : p.label).trim()));
  const byKey = new Map(list.map((p) => [p.key, p]));
  const keyToNode = new Map(), studyNode = new Map();
  // the full name first, the person's main name before another name they bear (Peter is also «سمعان»), and the people
  // with the most chapters first, so a minor namesake cannot take a major card's place
  const mainName = new Map(); for (const n of N.values()) { const k = norm(n.name); if (!mainName.has(k)) mainName.set(k, []); mainName.get(k).push(n); }
  people.sort((a, b) => b.chapters - a.chapters);
  for (const p of people) {
    const main = SAME[p.key] && byKey.has(SAME[p.key]) ? byKey.get(SAME[p.key]) : p;
    if (studyNode.has(main.key)) { keyToNode.set(p.key, studyNode.get(main.key)); studyNode.get(main.key) && N.get(studyNode.get(main.key)).apps.push(...p.apps); continue; }
    const label = String(p.prof ? p.prof.n : p.label).trim(), words = label.split(' ');
    const chs = new Set(p.apps.map((a) => a.b.id + '.' + a.n));
    let best = null, bestN = 0;
    for (const [k, idx] of [[label, mainName], [label, byName], [words.slice(0, 2).join(' '), mainName], [words[0], mainName], [words[0], byName]].map(([a, b]) => [norm(a), b])) {
      for (const n of idx.get(k) || []) { if (n.study) continue; const ov = n.refs.filter((r) => chs.has(chOf(r))).length; if (ov > bestN) { best = n; bestN = ov; } }
      if (best) break;
    }
    // a second card of a person already merged (the studies list «زكريا» and «زكريا بن عدو»): same node, more chapters
    if (!best) {
      let twin = null, tn = 0;
      for (const [k, idx] of [[label, byName], [words[0], byName]].map(([a, b]) => [norm(a), b])) for (const m of idx.get(k) || []) { if (!m.study) continue; const ov = m.refs.filter((r) => chs.has(chOf(r))).length; if (ov > tn) { twin = m; tn = ov; } }
      if (twin) { twin.apps.push(...p.apps); keyToNode.set(p.key, twin.id); studyNode.set(main.key, twin.id); alias.set(p.id, twin.id); continue; }
    }
    let n = best;
    if (!n) { const f = p.apps[0]; n = { id: p.id, name: label, alt: [], g: 'm', refs: [], era: eraOf(f.b.id, f.n), ord: order.get(f.b.id) * 1e3 + f.n, c: 0 }; N.set(n.id, n); }
    n.study = p; n.apps = [...p.apps]; n.img = imgOf(p.id); n.h = hrefOf(p); n.prof = p.prof;
    if (p.prof) n.name = n.name; // the Van Dyck spelling stays the node's name
    keyToNode.set(p.key, n.id); studyNode.set(main.key, n.id); alias.set(p.id, n.id);
  }
  // 3. family-tree people and the extra people of the relations file: found by name and verse
  const findBy = (name, ref) => { const k = norm(name), cand = byName.get(k) || byName.get(norm(name.split(' ')[0])) || []; const ch = chOf(ref); return cand.find((n) => n.refs.includes(ref)) || cand.find((n) => n.refs.some((r) => chOf(r) === ch)) || null; };
  const treeName = new Map(); for (const l of treeLinks) { treeName.set(l.a, [l.an, l.ref]); treeName.set(l.b, [l.bn, l.ref]); }
  const treeRef = new Map(); for (const l of treeLinks) treeRef.set(l.b, l.ref);
  for (const [t, [nm]] of treeName) { const ref = treeRef.get(t) || treeName.get(t)[1]; const n = findBy(t === 'jesus' ? 'يسوع' : nm, ref); if (n) alias.set('t:' + t, n.id); }
  for (const [x, nm, ref] of extra) { const n = findBy(nm.split(' ')[0], ref); if (!n) throw new Error(`atlas: extra person ${nm} not found in the names list at ${ref}`); alias.set('x:' + x, n.id); }
  const jesus = alias.get('t:jesus'); if (jesus) { const n = N.get(jesus); n.name = 'يسوع المسيح'; n.christ = 1; n.era = 8; }
  // names that more than one person bears: add "بن <father>", or where the person is first named
  const groups = new Map(); for (const n of N.values()) { const k = norm(n.name); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(n); }
  for (const g of groups.values()) if (g.length > 1) for (const n of g) {
    if (n.christ) continue;
    const fa = n.fam && n.fam.fa && N.get(tid.get(n.fam.fa));
    n.label = fa ? `${n.name} ${n.g === 'f' ? 'بنت' : 'بن'} ${fa.name}` : n.refs[0] ? `${n.name} (${refLabel(n.refs[0])})` : n.name;
  }
  for (const n of N.values()) if (!n.label) n.label = n.name;
  // 4. links. family: only where one verse names both people, and that verse is the link's reference
  const L = [], seen = new Set();
  const nameIn = (n, ref) => { const t = norm(verseText(ref)); return [n.name, ...n.alt].some((x) => t.includes(norm(x))) || (n.christ && t.includes(norm('يسوع'))); };
  const shared = (a, b) => { const s = new Set(b.refs); return a.refs.filter((r) => s.has(r)).find((r) => nameIn(a, r) && nameIn(b, r)); };
  let famKept = 0, famNoVerse = 0;
  const add = (a, b, k, s, ref) => { const key = [a.id, b.id].sort().join('|') + '|' + k; if (seen.has(key)) return; seen.add(key); L.push({ a: a.id, b: b.id, k, s, ref }); };
  for (const n of N.values()) {
    const F = n.fam; if (!F) continue;
    const rel = (ids, fn) => { for (const t of ids) { const o = N.get(tid.get(t)); if (!o) continue; const r = shared(n, o); if (!r) { famNoVerse++; if (process.env.ATLAS_DEBUG && famNoVerse % 120 === 1) console.log('no verse:', n.tip, n.name, '<->', o.tip, o.name, 'shared refs:', n.refs.filter((x) => o.refs.includes(x)).slice(0, 3).join(' ')); continue; } famKept++; fn(o, r); } };
    rel([F.fa, F.mo].filter(Boolean), (o, r) => add(o, n, 'f', `${n.name} ${n.g === 'f' ? 'ابنة' : 'ابن'} ${o.label}`, r));
    rel(F.part, (o, r) => { if (n.g === 'm') add(n, o, 'm', `${o.name} ${o.g === 'f' ? 'زوجة' : 'زوج'} ${n.label}`, r); else if (o.g !== 'm') add(n, o, 'm', `${o.name} و${n.name} زوجان`, r); });
    rel(F.sib, (o, r) => { if (n.id < o.id) add(n, o, 'f', `${o.name} ${o.g === 'f' ? 'أخت' : 'أخو'} ${n.label}`, r); });
  }
  // the relations file: marriage, teacher and disciple, conflict, events; both names checked in the verse
  const bad = [];
  const resolve = (k) => { if (k.startsWith('tree:')) { const id = alias.get('t:' + k.slice(5)); if (id) return id; throw new Error(`atlas: tree person ${k} not in the names list`); } if (k.startsWith('x:')) return alias.get(k); const id = keyToNode.get(k); if (!id) throw new Error(`atlas: no person with key ${k}`); return id; };
  for (const [ka, kb, k, s, ref, ma, mb] of relations) {
    let A, B; try { A = N.get(resolve(ka)); B = N.get(resolve(kb)); } catch (e) { bad.push(e.message); continue; }
    const vt = norm(verseText(ref)); let ok = true;
    for (const [who, m] of [[A, ma], [B, mb]]) { const ws = m ? [m] : [who.name, ...who.alt, who.name.split(' ')[0]]; if (!ws.some((w) => vt.includes(norm(w)))) { bad.push(`"${m || who.name}" not in ${ref}`); ok = false; } }
    if (/—/.test(s)) bad.push(`em dash in ${s}`);
    if (ok) add(A, B, k, s, ref);
  }
  if (bad.length) throw new Error('atlas relations:\n' + bad.join('\n'));
  // 5. named together in one verse (verses that name six people or fewer: lists and genealogies left out)
  const inVerse = new Map();
  for (const n of N.values()) for (const r of n.refs) { if (!inVerse.has(r)) inVerse.set(r, []); inVerse.get(r).push(n.id); }
  const tog = new Map();
  for (const [r, ids] of inVerse) { if (ids.length < 2 || ids.length > 6) continue; for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { for (const [x, y] of [[ids[i], ids[j]], [ids[j], ids[i]]]) { if (!tog.has(x)) tog.set(x, new Map()); const m = tog.get(x); if (!m.has(y)) m.set(y, []); m.get(y).push(r); } } }
  // 6. tiers: how much of the story each person carries
  for (const n of N.values()) { const k = Math.max(n.c, (n.apps || []).length * 6); n.tier = n.christ ? 0 : n.prof || k >= 60 ? 1 : k >= 12 ? 2 : 3; }
  return { N, L, alias, tog, stats: { famKept, famNoVerse } };
}

// layout at build time, a "galaxy": each era is a round cluster, placed right to left in the order of the story and
// staggered up and down so the map stays wide but not endless. Inside a cluster the people most named sit near the
// middle (a sunflower spiral), then a force pass pulls family and companions together and keeps everyone apart.
export function atlasLayout(D) {
  const cols = ERAS.map(() => []);
  for (const n of D.N.values()) cols[n.era].push(n);
  const SP = 44; // room per person (more room, fewer names on top of each other)
  const R = cols.map((c) => Math.max(260, Math.sqrt(c.length) * SP * 0.62 + 80));
  // centres: right to left, alternating above and below a middle line, close enough to read as one sky
  const cx = [], cy = []; let x = 0;
  R.forEach((r, i) => { x = i === 0 ? r : x + (R[i - 1] + r) * 0.62 + 40; cx.push(x); cy.push((i % 2 ? 1 : -1) * (R[i - 1] || r) * 0.95); });
  const pad = 220, minY = Math.min(...cy.map((y, i) => y - R[i])) - pad, maxY = Math.max(...cy.map((y, i) => y + R[i])) + pad;
  const W = Math.round(x + R.at(-1) + pad * 2), H = Math.round(maxY - minY);
  // right to left: the first era sits at the right edge
  const eras = ERAS.map((e, i) => ({ name: e[0], books: e[1], cx: Math.round(W - pad - cx[i]), cy: Math.round(cy[i] - minY), r: Math.round(R[i]), count: cols[i].length }));
  const adj = new Map(); for (const o of D.L) { if (!adj.has(o.a)) adj.set(o.a, []); if (!adj.has(o.b)) adj.set(o.b, []); adj.get(o.a).push(o.b); adj.get(o.b).push(o.a); }
  const GA = Math.PI * (3 - Math.sqrt(5));
  cols.forEach((c, ci) => {
    const e = eras[ci];
    c.sort((a, b) => (a.tier - b.tier) || (b.c - a.c) || (a.ord - b.ord));
    c.forEach((n, i) => { const rr = Math.sqrt((i + 0.5) / c.length) * (e.r - 40), t = i * GA; n.x = n.christ ? e.cx : e.cx + Math.cos(t) * rr; n.y = n.christ ? e.cy : e.cy + Math.sin(t) * rr; });
    const minD = n2 => (n2.tier <= 1 ? 62 : n2.tier === 2 ? 40 : 28);
    for (let it = 0, t = 18; it < 160; it++, t *= 0.982) {
      const cell = 60, grid = new Map(), key = (a, b) => a + ':' + b;
      for (const n of c) { n.dx = 0; n.dy = 0; const g = key(Math.floor(n.x / cell), Math.floor(n.y / cell)); if (!grid.has(g)) grid.set(g, []); grid.get(g).push(n); }
      for (const a of c) { const gx = Math.floor(a.x / cell), gy = Math.floor(a.y / cell); for (let ix = -1; ix <= 1; ix++) for (let iy = -1; iy <= 1; iy++) for (const b of grid.get(key(gx + ix, gy + iy)) || []) { if (b === a) continue; const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 0.01, m = (minD(a) + minD(b)) / 2; if (d < m) { const f = (m - d) * 0.5; a.dx += (dx / d) * f; a.dy += (dy / d) * f; } } }
      for (const n of c) {
        for (const o of adj.get(n.id) || []) { const m = D.N.get(o); if (!m || m.era !== n.era) continue; const dx = m.x - n.x, dy = m.y - n.y, d = Math.hypot(dx, dy) || 1; if (d > 40) { n.dx += (dx / d) * Math.min(6, d * 0.02); n.dy += (dy / d) * Math.min(6, d * 0.02); } }
        const ox = n.x - e.cx, oy = n.y - e.cy, od = Math.hypot(ox, oy) || 1; if (od > e.r - 30) { n.dx -= (ox / od) * (od - e.r + 30); n.dy -= (oy / od) * (od - e.r + 30); }
        if (n.christ) { n.dx = 0; n.dy = 0; }
        const d = Math.hypot(n.dx, n.dy); if (d > 0) { n.x += (n.dx / d) * Math.min(d, t); n.y += (n.dy / d) * Math.min(d, t); }
      }
    }
  });
  return { W, H, eras };
}

// the page data (fetched by the page) and the per-person panel files
export function atlasFiles(D, Lay, { verseText, refLabel, refHref, books }) {
  const ids = [...D.N.keys()], ix = new Map(ids.map((id, i) => [id, i]));
  const bk = new Map(books.map((b) => [b.id, b]));
  const chLabel = (r) => { const [b, c] = r.split('.'); return ar(`${bk.get(b).name.replace(/^(سفر|إنجيل|رسالة) /, '')} ${c}`); };
  const chHref = (r) => { const [b, c, v] = r.split('.'); return `book/${bk.get(b).slug}/${c}.html${v ? '#v' + v : ''}`; };
  const clip = (s, n) => (s.length > n ? s.slice(0, n).replace(/\s\S*$/, '') + '…' : s);
  const short = (s, n = 160) => clip(String(s || '').split(/(?<=[.؟!])\s/)[0], n);
  const nodes = ids.map((id) => { const n = D.N.get(id); return [id, n.label, n.era, n.tier, Math.round(n.x), Math.round(n.y), n.img || '', n.h || '', n.prof ? n.prof.role : n.fam ? bioOf(n.fam).split('، ')[0] : '', n.c || (n.apps || []).length, n.g === 'f' ? 1 : 0, n.refs[0] ? refLabel(n.refs[0]) : '']; });
  const links = D.L.map((o) => [ix.get(o.a), ix.get(o.b), o.k, o.s, o.ref ? refLabel(o.ref) : '', o.ref ? refHref(o.ref, 0) : '']);
  const data = { n: nodes, l: links, eras: Lay.eras.map((e) => [e.name, e.books, e.cx, e.cy, e.r, e.count]), W: Lay.W, H: Lay.H, al: Object.fromEntries(D.alias) };
  const per = new Map();
  for (const id of ids) {
    const n = D.N.get(id), F = n.fam;
    const nm = (t) => { const o = D.N.get(t && t.replace(/[^A-Za-z0-9.-]/g, '_')); return o ? o.name : ''; }; // plain names read better in a sentence
    const list = (a) => { a = a.filter(Boolean); return a.length <= 1 ? a.join('') : a.slice(0, -1).join('، ') + ' و' + a.at(-1); };
    const fam = [];
    if (F) {
      const par = [nm(F.fa), nm(F.mo)].filter(Boolean); if (par.length) fam.push(`${n.g === 'f' ? 'ابنة' : 'ابن'} ${par.join(' و')}`);
      const sib = F.sib.map(nm).filter(Boolean); if (sib.length) fam.push(`${n.g === 'f' ? 'أخت' : 'أخو'} ${list(sib)}`);
      const part = F.part.map(nm).filter(Boolean); if (part.length) fam.push(`${n.g === 'f' ? 'زوجة' : 'زوج'} ${list(part)}`);
      const kids = F.kids.map(nm).filter(Boolean); if (kids.length) fam.push(`${n.g === 'f' ? 'أم' : 'أبو'} ${list(kids.slice(0, 12))}${kids.length > 12 ? ' وغيرهم' : ''}`);
    }
    const count = n.refs.length ? `يُذكر اسمه في ${n.refs.length === 1 ? 'آية واحدة' : n.refs.length === 2 ? 'آيتين' : ar(n.refs.length) + (n.refs.length <= 10 ? ' آيات' : ' آية')}، أولها ${refLabel(n.refs[0])}.` : '';
    const sum = n.prof ? n.prof.line : n.study ? short(n.study.apps[0].d, 240) : '';
    // main events: the study's own (profile or chapter notes) where there is a study, else the first verses that name them
    const ev = n.prof ? n.prof.life.map(([k, v]) => [v, k, '']) : n.study ? n.apps.slice(0, 8).map((a) => [short(a.d), ar(`${a.b.name.replace(/^(سفر|إنجيل|رسالة) /, '')} ${a.n}`), `book/${a.b.slug}/${a.n}.html`])
      : n.refs.slice(0, 8).map((r) => ['«' + clip(verseText(r).replace(/[«»]/g, ''), 200) + '»', refLabel(r), chHref(r)]);
    const chs = new Map(); for (const r of n.refs) { const c = r.replace(/\.\d+$/, ''); chs.set(c, (chs.get(c) || 0) + 1); }
    if (!n.refs.length && n.apps) for (const a of n.apps) chs.set(a.b.id + '.' + a.n, 1);
    const read = [...chs].sort((a, b) => b[1] - a[1]).slice(0, 12).sort((a, b) => ids.indexOf(a) - ids.indexOf(b)).map(([c]) => [chLabel(c), chHref(c)]);
    const tog = [...(D.tog.get(id) || new Map())].sort((a, b) => b[1].length - a[1].length).slice(0, 40).map(([o, rs]) => [ix.get(o), rs.slice(0, 6).map((r) => [refLabel(r), refHref(r, 0)]), rs.length]);
    // where the person appears: each book, how many verses, a link to the first chapter there
    const byBook = new Map(); for (const r of n.refs) { const b = r.split('.')[0]; if (!byBook.has(b)) byBook.set(b, [0, r]); byBook.get(b)[0]++; }
    const where = [...byBook].map(([b, [k, r]]) => [bk.get(b).name.replace(/^(سفر|إنجيل|رسالة) /, ''), k, chHref(r)]);
    if (!where.length && n.apps) for (const a of n.apps) if (!where.find((w) => w[0] === a.b.name.replace(/^(سفر|إنجيل|رسالة) /, ''))) where.push([a.b.name.replace(/^(سفر|إنجيل|رسالة) /, ''), 0, `book/${a.b.slug}/${a.n}.html`]);
    const first = n.refs[0] ? [refLabel(n.refs[0]), chHref(n.refs[0]), clip(verseText(n.refs[0]).replace(/[«»]/g, ''), 260)] : null;
    per.set(id, { sum, bio: F ? bioOf(F) : '', fam: fam.join('. ') + (fam.length ? '.' : ''), count, first, where, ev, read, tog });
  }
  return { data, per };
}

export function atlasBody(D, u = '') {
  const people = D.n.length, fam = D.l.length;
  return `<div class="at" id="at" data-u="${u}">
<header class="at-top"><div class="at-tt"><h1>أطلس الشخصيات</h1><small>${ar(people)} شخصية مسمّاة في الكتاب · ${ar(fam)} صلة بآياتها</small></div>
<label class="at-q"><span class="vh">ابحث عن شخص</span><input type="search" placeholder="ابحث: داود، راعوث، بطرس…" autocomplete="off" aria-controls="at-hits"><div class="at-hits" id="at-hits" role="listbox" hidden></div></label>
<div class="at-tools" role="group" aria-label="العرض"><button type="button" data-ts="-1" aria-label="تصغير الخط">أ−</button><button type="button" data-ts="1" aria-label="تكبير الخط">أ+</button><button type="button" data-all aria-pressed="false">كل الأسماء</button></div>
<div class="at-kinds" role="group" aria-label="نوع الصلة">${[['f', 'العائلة'], ['m', 'زواج'], ['t', 'معلّم وتلميذ'], ['c', 'مواجهة'], ['e', 'حدث جمعهما'], ['v', 'في آية واحدة']].map(([k, t]) => `<button type="button" data-kind="${k}" aria-pressed="true"><i class="k-${k}"></i>${t}</button>`).join('')}</div></header>
<div class="at-stage" tabindex="0" aria-label="الخريطة: اسحب للتحرك، واستخدم + و − للتكبير">
<div class="at-pills"></div>
<div class="at-heads" aria-hidden="true"></div>
<p class="at-load">يُحمّل الأطلس…</p>
<div class="at-zoom"><button type="button" data-z="in" aria-label="تكبير">+</button><button type="button" data-z="out" aria-label="تصغير">−</button><button type="button" data-z="fit" aria-label="الخريطة كاملة">⌂</button><button type="button" data-z="full" aria-label="ملء الشاشة">⤢</button><span class="at-zl"></span></div>
<div class="at-leg"><b class="at-lv"></b><span>اسحب لتتحرك، واقرص أو استخدم + و − للتكبير</span><span>لون كل نجم = عصره، وحجمه = كم مرة يُذكر</span></div>
<div class="at-mini"><small>أين أنت في القصة</small><svg viewBox="0 0 240 76" aria-hidden="true"></svg></div>
</div>
<aside class="at-panel" hidden aria-live="polite"></aside>
<p class="at-src">الأسماء ومراجعها وصلات العائلة من قائمة أسماء العلم في <a href="https://github.com/STEPBible/STEPBible-Data" rel="noopener">STEPBible</a> (تندل هاوس، كامبريدج، رخصة CC BY 4.0)، والأسماء العربية كما يكتبها نص فاندايك. لا تظهر صلة إلا إذا ذكرت آية واحدة الشخصين معاً.</p>
<noscript><p class="at-ns">الأطلس يحتاج إلى JavaScript. يمكنك تصفح <a href="${u}people.html">صفحة الشخصيات</a>.</p></noscript>
</div>
<script src="${u}assets/atlas.js" defer></script>`;
}
