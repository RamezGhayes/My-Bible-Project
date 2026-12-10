// Finds the Van Dyck (Arabic) spelling of each Hebrew/Greek proper name in TIPNR.
// For one name (one Strong number) we take every verse that uses it, list the words (and word pairs) of those verses,
// and score each: how many of the verses have it (coverage), how rare it is in the whole Bible (so "ابن" and "الملك" lose),
// and how well its consonants match the Hebrew/Greek consonants (Van Dyck transliterates names from the originals).
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const TASH = /[ً-ٰٟـ]/g;
export const plain = (s) => s.replace(TASH, '').replace(/ٱ/g, 'ا');
export const norm = (s) => plain(s).replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
const AR_CLASS = { ب: 'B', ف: 'B', ت: 'T', ث: 'T', ط: 'T', ج: 'G', غ: 'E', ع: 'E', ك: 'K', خ: 'H', ق: 'K', ح: 'H', ه: 'H', ة: 'H', د: 'D', ذ: 'D', ر: 'R', ز: 'Z', س: 'S', ش: 'S', ص: 'S', ض: 'S', ل: 'L', م: 'M', ن: 'N' };
const HE_CLASS = { ב: 'B', פ: 'B', ף: 'B', ת: 'T', ט: 'T', ג: 'G', ע: 'E', כ: 'K', ך: 'K', ק: 'K', ח: 'H', ה: 'H', ד: 'D', ר: 'R', ז: 'Z', ס: 'S', ש: 'S', צ: 'S', ץ: 'S', ל: 'L', מ: 'M', ם: 'M', נ: 'N', ן: 'N' };
const GR_CLASS = { β: 'B', π: 'B', φ: 'B', τ: 'T', θ: 'T', γ: 'G', κ: 'K', χ: 'K', δ: 'D', ρ: 'R', ζ: 'Z', σ: 'S', ς: 'S', ξ: 'KS', ψ: 'BS', λ: 'L', μ: 'M', ν: 'N' };
const skelAr = (s) => [...norm(s)].map((c) => AR_CLASS[c] || '').join('');
export const skelSrc = (w) => { const g = w.normalize('NFD').toLowerCase(); return /[֐-׿]/.test(g) ? [...g].map((c) => HE_CLASS[c] || '').join('') : [...g].map((c) => GR_CLASS[c] || '').join(''); };
const lcs = (a, b) => { const d = Array(b.length + 1).fill(0); for (let i = 1; i <= a.length; i++) { let prev = 0; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(d[j], d[j - 1]); prev = t; } } return d[b.length]; };
export const sim = (cand, src) => { const a = skelAr(cand), b = skelSrc(src); if (!a.length || !b.length) return 0; return (2 * lcs(a, b)) / (a.length + b.length); };

// the whole Van Dyck text, tokenised once
export function loadBible() {
  const V = new Map();
  for (const f of fs.readdirSync(path.join(ROOT, 'data/bible'))) {
    if (!f.endsWith('.json') || f.startsWith('_')) continue;
    const j = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/bible', f), 'utf8'));
    for (const c of j.chapters) for (const v of c.verses) V.set(`${j.book}.${c.chapter}.${v.number}`, v.text);
  }
  return V;
}
const PREF = ['', 'و', 'ف', 'ب', 'ل', 'ك', 'وب', 'ول', 'فب', 'فل', 'وك', 'لل'];
// every candidate in a verse: [normalised key, surface form without vowel marks]
export function candidates(text) {
  const toks = plain(text).split(/[^ء-ي]+/).filter(Boolean);
  const out = new Map();
  const stems = (t) => PREF.filter((p) => t.startsWith(p) && t.length - p.length >= 2).map((p) => t.slice(p.length));
  toks.forEach((t, i) => {
    for (const s of stems(t)) { out.set(norm(s), s); if (toks[i + 1] && !/^و/.test(toks[i + 1])) out.set(norm(s) + ' ' + norm(toks[i + 1]), s + ' ' + toks[i + 1]); }
  });
  return out;
}
export function index(V) {
  const df = new Map(), cand = new Map();
  for (const [k, t] of V) { const c = candidates(t); cand.set(k, c); for (const key of c.keys()) df.set(key, (df.get(key) || 0) + 1); }
  return { df, cand, N: V.size };
}
// best Arabic spelling for one Hebrew/Greek word, given the verses that use it
export const near = (r) => { const m = /^(.*)\.(\d+)$/.exec(r); return [r, `${m[1]}.${+m[2] - 1}`, `${m[1]}.${+m[2] + 1}`]; };
export const candWin = (r, I) => { const o = new Map(); for (const x of near(r)) if (I.cand.has(x)) for (const [k, s] of I.cand.get(x)) if (!o.has(k)) o.set(k, s); return o; };
export function arabicFor(word, refs, I, win = false, pairs = null) {
  // two-word names only where the original is two words (מַלְכִּי־צֶדֶק, Baal-hanan), or nothing single fits
  if (pairs === null) { const multi = /[\u05BE\s-]/.test(word); const r1 = arabicFor(word, refs, I, win, multi); return r1 || (multi ? null : arabicFor(word, refs, I, win, true)); }
  const R = refs.filter((r) => I.cand.has(r)); if (!R.length) return null;
  const count = new Map(), surf = new Map();
  for (const r of R) for (const [k, s] of (win ? candWin(r, I) : I.cand.get(r))) { count.set(k, (count.get(k) || 0) + 1); const m = surf.get(k) || new Map(); m.set(s, (m.get(s) || 0) + 1); surf.set(k, m); }
  let best = null;
  for (const [k, n] of count) {
    const cov = n / R.length; if (cov < 0.34) continue;
    const S = sim(k.replace(' ', ''), word); if (S < 0.34) continue;
    const idf = Math.log(I.N / (I.df.get(k) || 1));
    if (/(^|\s)(بن|بنو|بني|ابن|ملك|اخت|اخو)(\s|$)/.test(k) && k.includes(' ')) continue; // "son of X", "king of": not a name
    if (S < 0.45 && !(cov >= 0.9 && R.length >= 5)) continue; // weak letter match needs strong, repeated evidence
    if (k.includes(' ') && !pairs) continue;
    if (k.includes(' ') && S <= sim(k.split(' ')[0], word) + 0.05) continue; // a word pair has to earn its second word (عماليق هؤلاء)
    const pair = k.includes(' ') ? 0.92 : 1;
    // the article (Van Dyck writes it ٱل, without hamza) + name is usually a clan or a description (التيماني); names that
    // begin with أل (أليشابع, ألعازار) keep their hamza and are not touched
    const al = [...surf.get(k).keys()].every((f) => /^ال/.test(f)) ? 0.3 : 1;
    const score = Math.pow(cov, 1.4) * (0.25 + S) * Math.min(idf, 9) * pair * al;
    if (!best || score > best.score) best = { key: k, cov, sim: S, idf, score, n, of: R.length };
  }
  if (!best) return null;
  // a prefix letter (و ف ب ل ك) that the stem also has without: keep the bare stem (ويهوشافاط -> يهوشافاط)
  // "and" (و) or "then" (ف) glued to the name: drop it unless the Hebrew/Greek name itself starts with that sound (وشتي, فرعون)
  const first = word.normalize('NFD').replace(/[^\p{L}]/gu, '').toLowerCase()[0] || '';
  for (const [p, keep] of [['و', 'ו'], ['ف', 'פπφ']]) { if (best.key.startsWith(p) && !keep.includes(first)) { const k = best.key.slice(1); if (count.get(k) >= best.n && k.length >= 2) best = { ...best, key: k, sim: sim(k.replace(' ', ''), word), stripped: p }; } }
  for (const p of ['و', 'ف', 'ب', 'ل', 'ك']) { if (best.key.startsWith(p)) { const k = best.key.slice(p.length); if (count.get(k) >= best.n && sim(k.replace(' ', ''), word) > best.sim) { best = { ...best, key: k, sim: sim(k.replace(' ', ''), word) }; } } }
  best.surface = [...surf.get(best.key)].sort((a, b) => b[1] - a[1])[0][0];
  if (/^[وف]/.test(best.surface) && best.stripped && norm(best.surface.slice(1)) === best.key) best.surface = best.surface.slice(1);
  return best;
}
