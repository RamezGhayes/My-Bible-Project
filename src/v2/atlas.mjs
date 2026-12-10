// «أطلس الشخصيات» (atlas.html): every person in the studies on one huge map you move and zoom like a map.
// Right to left = the order of the story (nine eras); each person sits in the era of their first appearance, and inside
// the era, earlier appearances sit higher. Links:
//   family    the family tree's own links (each name checked against a verse), written as a full sentence
//   m/t/c/e   content/people/relations.mjs: marriage, teacher and disciple, conflict, an event (each checked against its verse)
//   together  two people who appear in the same chapter study, with what each does there in the study's own words
// Nothing here is typed from memory: names, roles and events come from the studies, the profiles and the two files above.
import { ar, esc, refHref, refLabel, verseText } from '../lib.mjs';

export const ERAS = [
  ['البدايات', 'تك 1–10'], ['الآباء', 'تك 11–50، أيوب'], ['مصر والخروج', 'خر – تث'], ['الأرض والقضاة', 'يش – را'],
  ['المملكة', '1صم – 1مل 11، أخ'], ['الأنبياء والسبي', '1مل 12 – 2مل، الأنبياء'], ['العودة', 'عز – أس، حج – ملا'],
  ['حياة المسيح', 'الأناجيل'], ['الكنيسة الأولى', 'أع – رؤ']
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
  if (['Matt', 'Mark', 'Luke', 'John'].includes(id)) return 7;
  if (['2Kgs', 'Isa', 'Jer', 'Lam', 'Ezek', 'Dan', 'Hos', 'Joel', 'Amos', 'Obad', 'Jonah', 'Mic', 'Nah', 'Hab', 'Zeph'].includes(id)) return 5;
  return 8;
};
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
// family-tree people who are the same person as a study's people card (checked by hand: same name, same verse, same story)
export const TREE_SAME = {
  noah: 'ot:نوح', lot: 'ot:لوط', isaac: 'ot:إسحاق', jacob: 'ot:يعقوب', abraham: 'ot:إبراهيم', sarah: 'ot:سارة', adam: 'ot:آدم', ruth: 'ot:راعوث', boaz: 'ot:بوعز',
  obed: 'ot:عوبيد', jesse: 'ot:يسى', saul: 'ot:شاول بن قيس', solomon: 'ot:سليمان', absalom: 'ot:أبشالوم', bathsheba: 'ot:بثشبع', michal: 'ot:ميكال', abigail: 'ot:أبيجايل',
  rehoboam: 'ot:رحبعام بن سليمان', jeroboam: 'ot:يربعام بن ناباط', abijah: 'ot:أبيام', asa: 'ot:آسا', jehoshaphat: 'ot:يهوشافاط بن آسا', joram: 'ot:يهورام بن يهوشافاط',
  uzziah: 'ot:عزيا', jotham: 'ot:يوثام بن عزيا', ahaz: 'ot:آحاز', hezekiah: 'ot:حزقيا', amon: 'ot:آمون بن منسى', josiah: 'ot:يوشيا بن آمون', jehoahaz: 'ot:يهوآحاز بن يوشيا',
  jehoiakim: 'ot:يهوياقيم بن يوشيا', zedekiah: 'ot:صدقيا بن يوشيا', jeconiah: 'ot:يهوياكين بن يهوياقيم', zerubbabel: 'ot:زربابل', judah: 'ot:يهوذا'
};
const norm = (s) => String(s).replace(/[ً-ْٰـ]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
// "زوجته" said of the man on the line of the tree -> "سارة زوجة إبراهيم": the word with "his" loses it and the name follows
export function famSentence(x, rel, spine) {
  const [head, ...rest] = rel.split('، ');
  const w = head.split(' ');
  const i = w.findIndex((t) => /(ه|ته|يه)$/.test(t) && t.length > 2);
  if (i < 0) return `${x}، ${rel}، في بيت ${spine}`;
  const base = w[i].endsWith('ته') ? w[i].slice(0, -2) + 'ة' : w[i].endsWith('يه') ? w[i].slice(0, -1) : w[i].slice(0, -1);
  w.splice(i, 1, base, spine);
  return [x + ' ' + w.join(' '), ...rest].join('، ');
}

export function atlasData({ list, hasPage, imgOf, hrefOf, treeLinks, treeToPerson, relations, extra, books }) {
  const order = new Map(books.map((b, i) => [b.id, i]));
  const people = list.filter((p) => hasPage(p) && !NOT_PERSON.test(String(p.prof ? p.prof.n : p.label).trim()) && !NOT_PERSON_EXACT.has(String(p.prof ? p.prof.n : p.label).trim()));
  const byKey = new Map(list.map((p) => [p.key, p]));
  // one node per person; merged names keep the first card and add the other's appearances
  const N = new Map(), keyToNode = new Map(), alias = new Map();
  const add = (n) => { N.set(n.id, n); return n; };
  for (const p of people) {
    const k = SAME[p.key];
    if (k && byKey.has(k) && byKey.get(k) !== p) continue; // merged into its main card below
    const first = p.apps[0];
    add({ id: p.id, key: p.key, name: String(p.prof ? p.prof.n : p.label).trim(), era: eraOf(first.b.id, first.n), ord: order.get(first.b.id) * 200 + first.n, c: p.chapters, img: imgOf(p.id), h: hrefOf(p), prof: p.prof, apps: [...p.apps] });
    keyToNode.set(p.key, p.id);
  }
  for (const p of people) { const k = SAME[p.key]; if (k && keyToNode.has(k) && byKey.get(k) !== p) { const n = N.get(keyToNode.get(k)); n.apps.push(...p.apps); keyToNode.set(p.key, n.id); } }
  for (const n of N.values()) n.c = new Set(n.apps.map((a) => a.b.id + ':' + a.n)).size;
  // family-tree people: the same card where one exists, else a node of their own
  const treeNode = (t, name, ref) => {
    const viaMap = treeToPerson(t), viaSame = TREE_SAME[t] && keyToNode.get(TREE_SAME[t]);
    const pid = (viaMap && N.has(viaMap) && viaMap) || viaSame;
    if (pid) { alias.set('t:' + t, pid); return pid; }
    const id = 't:' + t;
    if (!N.has(id)) { const m = /^([1-3]?[A-Za-z]+)\.(\d+)/.exec(ref); const b = books.find((x) => x.id === m[1]); add({ id, name, era: t === 'jesus' ? 7 : eraOf(m[1], +m[2]), ord: order.get(m[1]) * 200 + +m[2], c: 0, img: '', h: 'tree.html', tree: 1, ref }); }
    return id;
  };
  const L = [], seen = new Map();
  // one link per pair and kind: a pair can be family and also a conflict (Saul and David), each with its own sentence and verse
  const link = (a, b, k, s, ref) => { if (a === b) return; const pk = a < b ? a + '|' + b : b + '|' + a; if (seen.has(pk + '|' + k)) return; const o = { a, b, k, s, ref }; L.push(o); seen.set(pk + '|' + k, o); if (!seen.has(pk)) seen.set(pk, o); };
  // 1. family tree
  for (const l of treeLinks) {
    const a = treeNode(l.a, l.an, l.ref), b = treeNode(l.b, l.bn, l.ref);
    const s = l.kind === 'line' ? `${l.an} وَلَدَ ${l.bn}، في سلسلة نسب المسيح` : famSentence(l.bn, l.rel, l.an);
    const kin = l.kind === 'line' || /^(ابن|ابنة|بنت|أخ|أخت|أم|أب|أبو|جد|حم|كنت|نسيب|عم|خال|زوج|خطيب|أرملة|سرية)/.test(l.rel);
    link(a, b, l.kind === 'side' && /^(زوج|خطيب|سرية)/.test(l.rel) ? 'm' : kin ? 'f' : 'e', s, l.ref);
  }
  // 2. extra people and the relations file, every name checked against its verse
  const extraIds = new Map();
  for (const [id, name, ref, role, match] of extra) {
    if (!norm(verseText(ref)).includes(norm(match))) throw new Error(`atlas: ${name} not in ${ref}`);
    const m = /^([1-3]?[A-Za-z]+)\.(\d+)/.exec(ref);
    add({ id: 'x:' + id, name, era: eraOf(m[1], +m[2]), ord: order.get(m[1]) * 200 + +m[2], c: 0, img: '', h: refHref(ref, 0), role, ref, extra: 1 });
    extraIds.set('x:' + id, 'x:' + id);
  }
  const resolve = (k) => {
    if (k.startsWith('tree:')) { const t = k.slice(5); const l = treeLinks.find((x) => x.a === t || x.b === t); if (!l) throw new Error(`atlas: no tree person ${t}`); return treeNode(t, l.a === t ? l.an : l.bn, l.a === t ? treeLinks.find((x) => x.b === t)?.ref || l.ref : l.ref); }
    if (k.startsWith('x:')) { if (!extraIds.has(k)) throw new Error(`atlas: no extra person ${k}`); return k; }
    const id = keyToNode.get(k); if (!id) throw new Error(`atlas: no person with key ${k}`); return id;
  };
  const bad = [];
  for (const [ka, kb, k, s, ref, ma, mb] of relations) {
    let a, b;
    try { a = resolve(ka); b = resolve(kb); } catch (e) { bad.push(e.message); continue; }
    const A = N.get(a), B = N.get(b), vt = norm(verseText(ref));
    let ok = true;
    for (const [who, m] of [[A, ma], [B, mb]]) { const w = norm(m || who.name.split(' ')[0]); if (!vt.includes(w)) { bad.push(`"${m || who.name}" not in ${ref}: ${verseText(ref).slice(0, 160)}`); ok = false; } }
    if (/—/.test(s)) bad.push(`em dash in ${s}`);
    if (ok) link(a, b, k, s, ref);
  }
  if (bad.length) throw new Error('atlas relations:\n' + bad.join('\n'));
  // 3. together in a chapter study
  const chapters = [], chIdx = new Map();
  const chKey = (a) => { const k = a.b.id + ':' + a.n; if (!chIdx.has(k)) { chIdx.set(k, chapters.length); chapters.push([a.b.slug, a.n, a.b.name.replace(/^(سفر|إنجيل|رسالة) /, '')]); } return chIdx.get(k); };
  const inCh = new Map();
  for (const n of N.values()) for (const a of n.apps || []) { const k = chKey(a); if (!inCh.has(k)) inCh.set(k, new Set()); inCh.get(k).add(n.id); }
  const tog = new Map();
  for (const [k, set] of inCh) { const ids = [...set]; if (ids.length > 40) continue; for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { const key = ids[i] < ids[j] ? ids[i] + '|' + ids[j] : ids[j] + '|' + ids[i]; if (!tog.has(key)) tog.set(key, []); tog.get(key).push(k); } }
  for (const [key, ch] of tog) { const [a, b] = key.split('|'); const prev = seen.get(key); if (prev) { prev.ch = ch; continue; } const o = { a, b, k: 'g', s: '', ch }; L.push(o); seen.set(key, o); }
  for (const o of L) if (o.k === 'g') { const A = N.get(o.a), B = N.get(o.b); o.s = `${A.name} و${B.name} يظهران معاً في ${o.ch.length === 1 ? 'أصحاح واحد' : o.ch.length === 2 ? 'أصحاحين' : ar(o.ch.length) + (o.ch.length <= 10 ? ' أصحاحات' : ' أصحاحاً')}`; }
  // tiers: Christ, then by how much of the story each person carries
  for (const n of N.values()) n.tier = n.id === 't:jesus' ? 0 : n.prof || n.c >= 8 ? 1 : n.c >= 3 ? 2 : 3;
  const deg = new Map(); for (const o of L) { deg.set(o.a, (deg.get(o.a) || 0) + 1); deg.set(o.b, (deg.get(o.b) || 0) + 1); }
  for (const n of N.values()) if (n.tier === 3 && (deg.get(n.id) || 0) >= 6) n.tier = 2;
  return { N, L, chapters, alias };
}

// layout at build time: era columns right to left, width by how many people they hold; inside a column, order of first
// appearance from top to bottom, then a short force pass so linked people sit near each other without overlapping
export function atlasLayout(D) {
  const H = 3400, cols = ERAS.map(() => []);
  for (const n of D.N.values()) cols[n.era].push(n);
  const widths = cols.map((c) => Math.max(300, Math.round(Math.sqrt(c.length) * 115)));
  const W = widths.reduce((a, b) => a + b, 0);
  let right = W; const eras = ERAS.map((e, i) => { const x2 = right; right -= widths[i]; return { name: e[0], books: e[1], x1: right, x2, w: widths[i], count: cols[i].length }; });
  let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const adj = new Map(); for (const o of D.L) { if (!adj.has(o.a)) adj.set(o.a, []); if (!adj.has(o.b)) adj.set(o.b, []); const w = o.k === 'g' ? Math.min(3, o.ch.length) * 0.2 : 1; adj.get(o.a).push([o.b, w]); adj.get(o.b).push([o.a, w]); }
  cols.forEach((c, ci) => {
    const e = eras[ci]; c.sort((a, b) => a.ord - b.ord || b.c - a.c);
    c.forEach((n, i) => { n.y0 = 130 + ((i + 0.5) / c.length) * (H - 230); n.x = e.x1 + 40 + rnd() * (e.w - 80); n.y = n.y0; if (n.tier === 0) { n.x = (e.x1 + e.x2) / 2; } });
  });
  cols.forEach((c, ci) => {
    const e = eras[ci];
    const k = Math.sqrt(((e.w - 60) * (H - 200)) / Math.max(1, c.length)) * 0.55;
    for (let it = 0, t = 40; it < 260; it++, t *= 0.985) {
      for (const n of c) { n.dx = 0; n.dy = 0; }
      for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) { const a = c[i], b = c[j]; let dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 0.01; if (d > k * 3) continue; const f = (k * k) / d; dx /= d; dy /= d; a.dx += dx * f; a.dy += dy * f; b.dx -= dx * f; b.dy -= dy * f; }
      for (const n of c) {
        for (const [o, w] of adj.get(n.id) || []) { const m = D.N.get(o); if (!m) continue; const dx = m.x - n.x, dy = m.y - n.y, d = Math.hypot(dx, dy) || 1; const f = Math.min(d, 400) * 0.02 * w; n.dx += (dx / d) * f * 6; n.dy += (dy / d) * f * 6; }
        n.dy += (n.y0 - n.y) * 0.35;
        if (n.tier === 0) { n.dx = 0; n.dy = 0; }
        const d = Math.hypot(n.dx, n.dy) || 1; n.x += (n.dx / d) * Math.min(d, t); n.y += (n.dy / d) * Math.min(d, t);
        n.x = Math.max(e.x1 + 34, Math.min(e.x2 - 34, n.x)); n.y = Math.max(110, Math.min(H - 50, n.y));
      }
    }
  });
  return { W, H, eras };
}

// the page data (compact) and the per-person panel files
export function atlasFiles(D, Lay) {
  const ids = [...D.N.keys()], ix = new Map(ids.map((id, i) => [id, i]));
  const short = (s, n = 120) => { const t = String(s || '').split(/(?<=[.؟!])\s/)[0]; return t.length > n ? t.slice(0, n).replace(/\s\S*$/, '') + '…' : t; };
  const nodes = ids.map((id) => { const n = D.N.get(id); return [id, n.name, n.era, n.tier, Math.round(n.x), Math.round(n.y), n.img || '', n.h, n.prof ? n.prof.role : n.role || '', n.c]; });
  const links = D.L.map((o) => [ix.get(o.a), ix.get(o.b), o.k, o.s, o.ref ? refLabel(o.ref) : '', o.ref ? refHref(o.ref, 0) : '', o.ch || 0]);
  const page = { n: nodes, l: links, c: D.chapters, eras: Lay.eras.map((e) => [e.name, e.books, e.x1, e.w, e.count]), W: Lay.W, H: Lay.H, al: Object.fromEntries(D.alias) };
  const per = new Map();
  for (const id of ids) {
    const n = D.N.get(id), apps = {};
    for (const a of n.apps || []) { const k = D.chapters.findIndex((c) => c[0] === a.b.slug && c[1] === a.n); if (k >= 0 && a.d) apps[k] = apps[k] ? apps[k] + ' ' + a.d : a.d; }
    const evs = n.prof ? n.prof.life.map(([k, v]) => [v, k, '']) : (n.apps || []).slice(0, 8).map((a) => [short(a.d, 160), ar(`${a.b.name.replace(/^(سفر|إنجيل|رسالة) /, '')} ${a.n}`), `book/${a.b.slug}/${a.n}.html`]);
    const read = [...new Map((n.apps || []).map((a) => [a.b.id + a.n, [ar(`${a.b.name.replace(/^(سفر|إنجيل|رسالة) /, '')} ${a.n}`), `book/${a.b.slug}/${a.n}.html`]])).values()].slice(0, 12);
    if (n.ref && !read.length) read.push([refLabel(n.ref), refHref(n.ref, 0)]);
    per.set(id, { sum: n.prof ? n.prof.line : n.tree ? 'من شجرة العائلة: اسم في سلسلة النسب.' : n.extra ? n.role : short(n.apps[0].d, 220), role: n.prof ? n.prof.role : n.role || '', ev: evs, read, apps });
  }
  return { page, per };
}

export function atlasBody(P, u = '') {
  const people = P.n.length, fam = P.l.filter((l) => l[2] !== 'g').length, tog = P.l.length - fam;
  return `<div class="at" id="at" data-u="${u}">
<header class="at-top"><div class="at-tt"><h1>أطلس الشخصيات</h1><small>${ar(people)} شخصية · ${ar(fam)} صلة مكتوبة · ${ar(tog)} لقاء في أصحاح</small></div>
<label class="at-q"><span class="vh">ابحث عن شخص</span><input type="search" placeholder="ابحث: داود، راعوث، بطرس…" autocomplete="off" aria-controls="at-hits"><div class="at-hits" id="at-hits" role="listbox" hidden></div></label>
<div class="at-kinds" role="group" aria-label="نوع الصلة">${[['f', 'العائلة'], ['m', 'زواج'], ['t', 'معلّم وتلميذ'], ['c', 'مواجهة'], ['e', 'حدث جمعهما'], ['g', 'في أصحاح واحد']].map(([k, t]) => `<button type="button" data-kind="${k}" aria-pressed="${k === 'g' ? 'false' : 'true'}"><i class="k-${k}"></i>${t}</button>`).join('')}</div></header>
<div class="at-stage" tabindex="0" aria-label="الخريطة: اسحب للتحرك، واستخدم + و − للتكبير">
<div class="at-world"><svg class="at-lines" aria-hidden="true"></svg><div class="at-bands" aria-hidden="true"></div><div class="at-pills"></div><div class="at-nodes"></div></div>
<div class="at-heads" aria-hidden="true"></div>
<div class="at-zoom"><button type="button" data-z="in" aria-label="تكبير">+</button><button type="button" data-z="out" aria-label="تصغير">−</button><button type="button" data-z="fit" aria-label="الخريطة كاملة">⤢</button><span class="at-zl"></span></div>
<div class="at-leg"><b class="at-lv"></b><span>اسحب لتتحرك، واقرص أو استخدم + و − للتكبير</span><span>حجم الدائرة = مكانة الشخص في القصة</span></div>
<div class="at-mini"><small>أين أنت في القصة</small><svg viewBox="0 0 240 76" aria-hidden="true"></svg></div>
</div>
<aside class="at-panel" hidden aria-live="polite"></aside>
<noscript><p class="at-ns">الأطلس يحتاج إلى JavaScript. يمكنك تصفح <a href="${u}people.html">صفحة الشخصيات</a>.</p></noscript>
</div>
<script type="application/json" id="atdata">${JSON.stringify(P).replace(/</g, '\\u003c')}</script>
<script src="${u}assets/atlas.js" defer></script>`;
}
