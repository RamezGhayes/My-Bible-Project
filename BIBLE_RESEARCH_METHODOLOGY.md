# BIBLE_RESEARCH_METHODOLOGY.md: How every book is researched and written

This file turns the Master Project Mandate into working rules for this repository. Where a rule here and `CLAUDE.md` section 7 ("rules with no exception") overlap, both apply; where they conflict, stop and ask the owner. Open conflicts are listed in section 10.

## 1. Authority

- Scripture is the final authority. The historic Reformed confessions (Westminster Standards first; Three Forms of Unity, Second Helvetic, French, Scots and Savoy alongside; the 1689 London Baptist Confession for comparison) are subordinate witnesses.
- The site's theological position is historic confessional Reformed theology. Other positions are described fairly and in their strongest form, attributed to those who hold them, and never presented as the site's position or as a consensus.
- **Never manufacture a Reformed interpretation.** Show it from the text. Where the text does not establish a conclusion, say so.
- Intramural Reformed disagreements (e.g. days of creation; the republication of the covenant of works at Sinai; the relation of the covenant of redemption to the covenant of grace; infant baptism and the 1689 alternative; amillennial and postmillennial eschatology; the Sabbath) are presented as intramural, with each side's argument.

## 2. Exegetical procedure for a passage

1. Read the passage in Van Dyke (`node tools/deep/bk.mjs <Id> <ch>`) and in the original (`txt.mjs` / `gnt.mjs` for Greek; Hebrew via the OSHB tools once installed).
2. Fix the genre and the literary unit; read the surrounding argument or narrative.
3. Historical and cultural setting; separate established fact from hypothesis and disputed reconstruction.
4. Structure of the passage; then verse-by-verse exposition (every verse in the deep study, once).
5. Original-language observations that change the meaning (section 3).
6. Textual and translation issues: where Van Dyke follows a reading that differs from the Masoretic Text, the Septuagint, Qumran or the critical Greek text, say so plainly, without alarm and without hiding it.
7. Relation to earlier and later revelation; New Testament use; typology graded (section 5).
8. Covenant significance (section 6).
9. Doctrine: what the passage teaches, tied to the confessions where they speak to it.
10. Alternatives and disagreements, each with its argument and its holders.
11. Synthesis and responsible application.

Not every heading belongs in every chapter. Use what the passage needs. A summary is never a substitute for exposition.

## 3. Hebrew, Aramaic and Greek

For each significant observation: the word or construction; transliteration; meaning in this context; morphology and syntax where relevant; why it matters; legitimate alternatives. Do not build doctrine on an isolated lexical possibility; avoid root fallacies and "illegitimate totality transfer".

- Every Greek word in a deep study must occur in SBLGNT in the verses cited, with its MorphGNT lemma (`check-deep` enforces this once `tools/deep/setup.sh` has run). Hebrew words must match OSHB/WLC in the same way.
- Counts ("occurs 5 times in Matthew") are checked with `count.mjs` before writing.
- **Transliteration:** the baseline found two systems in use, including the non-Arabic letters "ڤ" (222 files) and "پ" (121 files). Proposal for owner approval: plain Arabic letters only, with ب for both b and v and ف for both p and f, spirantised letters not marked, and vowels approximated with Arabic vowel signs only when needed. Until approved, do not change existing transliterations in bulk.

## 4. Genre

Interpret by genre: Torah and law; historical narrative (description is not automatically prescription; do not reduce narrative to moral lessons); poetry and parallelism (not read as prose); wisdom; prophecy (near and far fulfilment distinguished where appropriate); apocalyptic; genealogy; covenant speech; psalm and prayer; gospel; epistle (follow the whole argument); Revelation (symbolism, Old Testament imagery, first-century setting; no speculative political identifications).

## 5. Christ-centred reading and typology: the five levels

Every Christological connection is graded, and the grade is stated in the prose (it need not be a new field):

| Level | Meaning | Required warrant |
|---|---|---|
| 1 | Explicit prophecy | The text predicts, and the NT cites it as fulfilled |
| 2 | Typology established by Scripture | The NT itself draws the correspondence (e.g. Num 21 with John 3:14 to 15) |
| 3 | Canonical theological pattern | A pattern the canon develops (e.g. seed, temple, exodus) traced through texts, without a single NT proof text |
| 4 | Broader theological implication | A doctrinal inference from the passage, stated as an inference |
| 5 | Speculative allegory | Not used as the site's teaching. May be reported as history of interpretation, labelled |

Use the New Testament's own interpretation as the primary guide. Never invent a connection because an object resembles something in the New Testament.

## 6. Covenant framework

Trace, where the text raises them: the covenant of works and Adam as representative head; the covenant of grace from Genesis 3:15; the Noahic, Abrahamic, Mosaic and Davidic covenants; the New Covenant promised in the prophets and inaugurated in Christ. Distinguish the one covenant of grace from its historical administrations; give each covenant its own historical and theological function; do not flatten them. Represent differences among Reformed covenant theologians accurately (e.g. Witsius, Vos, Murray, Kline, Robertson, Horton, Gaffin). Confessional anchors: WCF 7, 8, 19; WLC 20 and 30 to 36; Heidelberg and Belgic where they speak (references to be verified against the official texts; see the source register).

## 7. Certainty and how disagreement is shown

- Use the existing tags honestly: `agreed` (no serious dispute among orthodox interpreters), `likely` (the stronger case, with real alternatives), `debated` (a live disagreement).
- In `issues` and `hard`, name the Reformed reading as the site's where there is one; give the others fairly with their holders; then state what follows. Until owner decision D1, existing "ما نتفق عليه" notes are not removed in bulk; new notes follow D1 once decided.
- Distinguish: the text says; the confession says; a theologian argues; scholars hypothesise.

## 8. Sources and citation

- Every source used is listed in `BIBLE_SOURCE_REGISTER.md` with one of four statuses: **DC** directly consulted; **VE** verified excerpt or accessible preview; **SD** known only through secondary discussion; **BR** bibliographic reference only.
- Only a DC or VE source may be quoted or paraphrased as saying something specific. An SD source is attributed as "according to X, Y argues". A BR source may appear in a bibliography or reading list, never as support for a specific claim.
- **No page numbers** unless the edition and page were checked and recorded in the register.
- Commentator voices keep the existing rule: Arabic paraphrase of 6 to 10 sentences, each entry with verbatim English `basis` phrases (40 words at most) copied from `node tools/sources/show.mjs` output, checked by `check-basis`.
- Do not use a name as decoration: say what the author argues and why it matters here.
- Never fabricate a quotation, page, article, position, grammatical claim, historical or archaeological fact, textual variant or consensus. If evidence is not available, say so.

## 9. Arabic editorial standard

Inherited rules (from `CLAUDE.md` section 7 and the audit procedure), still binding:
- «» only for verbatim Van Dyke text (checked by `check-quotes`); any other quotation in "".
- No em dash (—) in Arabic text. Western digits (123) in the source files.
- Formal, precise Modern Standard Arabic; natural theological Arabic rather than calque from English; no colloquial; no Islamic-flavoured phrasing; no depiction of Christ in words or images.
- Terms follow `BIBLE_THEOLOGICAL_GLOSSARY.md`.
- No inflated prose, no generic devotional filler, no repetition.
- NIV may be used as a comparison translation where it clarifies a point; Van Dyke remains the displayed text.

## 10. Conflicts with existing project rules (waiting for owner decisions)

| Mandate | Existing rule | Decision |
|---|---|---|
| Reformed is not one option among equals | Principle 4: covenant and dispensational views side by side, ending in "ما نتفق عليه" | D1 |
| Consult BHS, HALOT, NICOT, modern Reformed theologians | `CLAUDE.md` 3: no source outside the repository, nothing from memory | D2 |
| Never manually reproduce Scripture; use references | Verbatim «» quotations checked against Van Dyke; unmarked paraphrase in `outline` and `links` | D3 |
| Academic research library | Reader is "the ordinary Arabic reader, not the academic" | D4 (layer roles) |
| Reformed voices | Guzik and MacArthur supply most NT voices | D5 |

## 11. Checklists

**Introduction (18 elements, mandate section 6):** 1 identity and canonical position; 2 authorship and debates; 3 date and setting; 4 original audience; 5 historical and cultural background; 6 genre; 7 structure; 8 major themes; 9 covenant framework; 10 redemptive-historical position; 11 relation to the rest of Scripture; 12 Christological significance; 13 major doctrines; 14 Reformed interpretation; 15 difficult questions; 16 scholarly disagreements; 17 purpose and message; 18 bibliography and sources with statuses.

**Chapter (19 elements, mandate section 7; apply as relevant):** literary context; historical context; structure; passage-by-passage exposition; original language; textual and translation issues; grammar and syntax; author's argument and purpose; background; biblical-theological themes; covenant significance; relation to earlier revelation; relation to later revelation; Christological significance (graded); Reformed doctrinal implications; alternatives and disagreements; synthesis; responsible application; verified references.

**Quality questions (mandate section 13), asked of every chapter:** faithful to the passage? context respected? original language accurate? covenant framework justified? Christ connection established by Scripture? Reformed conclusion supported by the passage and the canon? alternatives fair? citations real? Arabic clear and precise? does it add understanding rather than repeat formulas? If the existing study already passes, keep it.

## 12. Validation (all must pass before a commit)

```
node scripts/check-voices.mjs
node scripts/check-basis.mjs <slug>
node scripts/check-deep.mjs content/books/<slug>
npm run build
node scripts/check-quotes.mjs
node scripts/check-links.mjs
node scripts/review-check.mjs content/books/<slug>
```

Known baseline exceptions: `review-check` flags em dashes inside verbatim English `basis` phrases (21 files); `check-deep` checks no Hebrew or Greek words until `tools/deep/setup.sh` has run (owner decision D6). Fix any regression introduced by a change; report pre-existing failures separately.
