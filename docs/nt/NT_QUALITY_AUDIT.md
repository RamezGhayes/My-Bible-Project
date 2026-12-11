# NT Quality Audit (New Testament studies)

Audit date: 11 December 2026. Branch: `nt-revision` (from `v14`). Scope: the 27 New Testament books, 260 chapters, 7,957 verses.

## 1. How this audit was done, and its limits

The New Testament content is very large: about 20 MB of Arabic study text (intro + chapter study + deep study + commentator voices for each chapter). It was not possible to read every word of it in this first pass, and this report does not pretend otherwise. The audit has three layers:

1. **Automated measurement of every chapter** (`node tools/nt/audit.mjs`): coverage of every verse, density of notes, Greek words analysed, grammatical vocabulary, text-critical notes, Old Testament entries, interpretive options, Reformed theology entries, confession references, history-of-interpretation entries, commentator voices. Output: `tools/nt/audit.json`.
2. **Automated verification against primary texts, for every chapter:**
   - Every Van Dyke quotation in «» checked verbatim (`scripts/check-quotes.mjs`): 0 failures.
   - Every Greek form and lemma in the deep studies checked against SBLGNT/MorphGNT (`scripts/check-deep.mjs`): 0 failures in Matthew; the same check passes for all books in the build.
   - Every word-frequency claim ("only here in the NT", "three times in Hebrews") checked against SBLGNT lemma counts (`node tools/nt/check-counts.mjs`): 2,366 claims, 19 flagged, and on inspection most of the 19 are parser false positives (a word repeated within one verse, or "only here" meaning "only in this passage"). Frequency claims are reliable.
   - Every confession reference (Westminster Confession, Larger and Shorter Catechisms, Heidelberg, Belgic) checked against the public-domain texts (`node tools/nt/check-confessions.mjs`): 892 references, 0 point to a paragraph that does not exist. For Matthew, every reference was also read against the paragraph it names (`--list`), and all fit the claim they support.
3. **Sampled close reading** of the deep studies of Matthew 1 and 16, Mark 13, Luke 16, John 6, Acts 15, Romans 9, 1 Corinthians 11, Galatians 3, Ephesians 1, Hebrews 6, James 2, Philemon, 3 John and Revelation 20, plus the introduction and chapter study of Matthew 1. The qualitative findings below come from these samples and from targeted searches across all books for known problem patterns.

The per-book chapters therefore carry the status **"Not audited"** in `NT_PROGRESS.md` (full reading audit not yet done) with **automated screening done**. Matthew chapters move to "Audit completed" one by one as each is read in full during its revision.

The composite score in the table is a screening aid only: it measures depth per verse relative to the best NT book on each measure. It does not measure truth.

## 2. Overall verdict

The existing NT studies are **better than superficial**. They are careful, fair to disagreement, mark disputed points (`agreed / likely / debated`), cover every verse of every chapter, quote Van Dyke verbatim, and their Greek forms, lemmas, word counts and confession references check out against primary texts. Most samples present competing views with arguments and end with a reasoned note.

The real weaknesses are systematic rather than local:

1. **Source transparency (most serious, all books).** The "history of interpretation" sections attribute positions to named works. For Calvin, Matthew Henry and Gill the repository holds the public-domain texts, so claims can be checked. For everything else (Chrysostom, Augustine, Jerome, Luther, Owen, Hodge, and especially modern scholars) the claim was written without a recorded consultation, and the page footer says only that these are "summaries of their ideas from the works named". 143 history entries across the NT name scholars active after 1960 (Carson, France, Wright, Dunn, Stott, Moo, Bock and others) whose books cannot be read here. These may well be correct, but they are unverified and the reader cannot tell. `NT_SOURCE_REGISTER.md` now records the real status of each source.
2. **Old Testament use without textual comparison (all books except Hebrews).** Section 8 of the brief asks for the Hebrew text, the Septuagint and the NT Greek to be compared for every important quotation. Across 1,593 OT entries in the NT deep studies only 128 mention the Septuagint or the Hebrew text at all, and about half of those are in Hebrews. Matthew: 7 of 204. Mark: 0 of 113. Revelation: 0 of 179.
3. **Greek syntax in the Gospels and Revelation.** The Greek is mostly lexical (a word, its parsing, a gloss). Clause structure, conjunctions, participle function, genitive types and article use are thin in Matthew, Mark and Luke (about 1.1 to 1.3 Greek words analysed per verse and about 10 grammatical terms per 10 verses, against 3.4 and 37 in Hebrews).
4. **Verbal aspect overreading (a recurring pattern).** Some notes press tense-forms further than grammar allows, for example an aorist imperative explained as "a decisive coming", or every present imperative as "continuous action". Targeted search finds about 30 candidate aorist overreadings and about 110 "present = continuous" notes across the NT; many are defensible, some are not. Each needs review against Wallace's and Porter/Fanning-style cautions.
5. **Textual criticism stated generally.** Variant notes say "the oldest manuscripts read" without tying the claim to an edition. The SBLGNT apparatus (which reports the NA28 reading at each place where WH, Tregelles, NA28, NIV and the Robinson-Pierpont Byzantine text differ) now makes these checkable. Where Van Dyke follows the Textus Receptus against NA28 the reader needs to know it, because the displayed Arabic text then differs from the Greek being discussed.
6. **Reformed assessment uneven.** Every book has Reformed theology entries, but in Matthew, Mark and Luke only about 2 per chapter, and controversies are sometimes closed with a preferred view without saying why the textual evidence favours it.
7. **Commentator voices.** Revelation has none. Matthew, Mark, Luke and Acts use David Guzik (Enduring Word, Arabic, with permission) and John MacArthur; the public-domain Reformed commentators already in the repository (Calvin, Henry, Gill) are not used in the Gospel voices.

## 3. Strongest and weakest

**Strongest** (deep, dense, best on OT text forms and syntax): **Hebrews** (ranked first on almost every measure, and the only book that regularly compares LXX and MT), **Jude**, **Acts** (strong historical background and text criticism), **John** (rich on interpretive views and textual issues), **James** and **2 Peter**.

**Weakest** (relative to the standard in the brief): **3 John, Philemon, Luke, 2 John, Matthew, Titus, Mark.** The three Synoptic Gospels are the weakest large books: long, narrative, and the thinnest in Greek per verse, syntax, OT text-form comparison and Reformed assessment. The short letters (2–3 John, Philemon, Titus) score low mainly because they have few OT entries and few history entries, which is partly natural for their content; their per-verse notes are adequate.

The brief's order (Matthew first) therefore also starts with one of the books that most needs work.

## 4. Metrics per book

Measured by `tools/nt/audit.mjs` and `/tools/nt` checks on 11 December 2026. "Modern-scholar history entries" counts history-of-interpretation entries for scholars active after 1960 (unverifiable here).

| Rank | Book | Ch | Verses | Score | Deep notes chars/verse | Greek words/verse | Grammar terms/10v | Text-crit mentions/ch | OT entries/ch | OT entries comparing LXX or Hebrew | Interpretive views/ch | Reformed theology entries/ch | Confession refs/ch | Modern-scholar history entries | Commentator voices/ch |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | hebrews | 13 | 303 | 73 | 499 | 3.37 | 36.93 | 3.1 | 4.8 | 31 of 63 | 8.9 | 5 | 5.4 | 2 of 73 | 14.3 (owen+calvin) |
| 2 | jude | 1 | 25 | 71 | 434 | 3.44 | 42.8 | 5 | 8 | 0 of 8 | 7 | 5 | 5 | 0 of 5 | 23 (calvin) |
| 3 | acts | 28 | 1007 | 68 | 489 | 2.19 | 22.09 | 12 | 7.7 | 7 of 216 | 3.5 | 4 | 4.4 | 21 of 136 | 27.6 (guzik+mac) |
| 4 | john | 21 | 879 | 67 | 389 | 1.66 | 15.81 | 9.9 | 7.6 | 10 of 159 | 3.6 | 4.4 | 4.5 | 14 of 119 | 35.1 (guzik+mac) |
| 5 | james | 5 | 108 | 66 | 477 | 3.58 | 32.5 | 1.2 | 5.2 | 2 of 26 | 6.8 | 4.6 | 4 | 0 of 17 | 12.8 (calvin) |
| 6 | 2-peter | 3 | 61 | 61 | 463 | 3.2 | 35.74 | 2.3 | 4.3 | 1 of 13 | 4.7 | 4.7 | 4.3 | 0 of 9 | 9.7 (calvin) |
| 7 | romans | 16 | 433 | 60 | 350 | 2.18 | 18.36 | 4.9 | 7.3 | 12 of 117 | 2.9 | 3.2 | 3.2 | 27 of 92 | 28.9 (guzik+mac+piper+hodge) |
| 8 | colossians | 4 | 95 | 59 | 377 | 2.32 | 27.05 | 14.3 | 3.5 | 1 of 14 | 5.5 | 4 | 3.5 | 1 of 16 | 17.5 (guzik+mac) |
| 9 | 1-peter | 5 | 105 | 59 | 445 | 3.06 | 32.48 | 0.4 | 5.4 | 8 of 27 | 5.4 | 4.4 | 3.8 | 0 of 15 | 11.4 (calvin) |
| 10 | 1-timothy | 6 | 114 | 57 | 424 | 2.79 | 24.04 | 6.8 | 4.5 | 2 of 27 | 5.2 | 3 | 2.7 | 0 of 26 | 9.5 (mhc) |
| 11 | galatians | 6 | 149 | 56 | 358 | 2.44 | 22.89 | 5.5 | 4.5 | 6 of 27 | 5.7 | 3.7 | 3.8 | 2 of 29 | 22.5 (guzik+mac+piper) |
| 12 | ephesians | 6 | 155 | 54 | 325 | 2.45 | 24.97 | 5 | 5 | 4 of 30 | 7 | 3.2 | 3.5 | 10 of 32 | 20 (guzik+mac+hodge+calvin) |
| 13 | revelation | 22 | 404 | 52 | 394 | 2.37 | 23.74 | 0.7 | 8.1 | 0 of 179 | 5.4 | 4 | 4.1 | 5 of 58 | 0 (none) |
| 14 | 2-timothy | 4 | 83 | 51 | 341 | 2.64 | 23.73 | 4 | 3.3 | 1 of 13 | 5 | 2.3 | 2.5 | 1 of 15 | 11 (mhc) |
| 15 | philippians | 4 | 104 | 50 | 351 | 2.32 | 21.15 | 4.5 | 3.5 | 2 of 14 | 4.8 | 3 | 2.8 | 1 of 18 | 25.5 (guzik+mac) |
| 16 | 2-corinthians | 13 | 257 | 49 | 364 | 2.08 | 19.65 | 5.6 | 3.4 | 10 of 44 | 3.6 | 2.7 | 2.4 | 11 of 60 | 20.2 (guzik+mac+hodge) |
| 17 | 1-thessalonians | 5 | 89 | 48 | 327 | 2.1 | 16.74 | 6 | 3.8 | 0 of 19 | 3.2 | 2.8 | 3 | 3 of 19 | 15.4 (guzik+mac) |
| 18 | 2-thessalonians | 3 | 47 | 48 | 301 | 2.32 | 18.72 | 8 | 4.3 | 3 of 13 | 6.7 | 3 | 2.7 | 0 of 14 | 16.3 (guzik+mac) |
| 19 | 1-john | 5 | 105 | 47 | 351 | 2.14 | 20.19 | 2.4 | 2.8 | 0 of 14 | 5.8 | 4.6 | 4.6 | 0 of 16 | 10.8 (calvin) |
| 20 | 1-corinthians | 16 | 437 | 46 | 280 | 1.82 | 14.46 | 4.4 | 4.3 | 6 of 68 | 3.4 | 2.9 | 2.6 | 12 of 80 | 17.4 (guzik+mac+hodge) |
| 21 | mark | 16 | 678 | 45 | 247 | 1.28 | 10.94 | 9.3 | 7.1 | 0 of 113 | 2.3 | 2.1 | 1.9 | 19 of 64 | 60.1 (calvin+mhc+guzik+mac+sproul+ryle) |
| 22 | titus | 3 | 46 | 45 | 335 | 1.83 | 17.61 | 4 | 2.3 | 0 of 7 | 6.3 | 2 | 1.7 | 0 of 9 | 18.3 (guzik+mac) |
| 23 | matthew | 28 | 1071 | 44 | 267 | 1.2 | 10.35 | 3.6 | 7.3 | 7 of 204 | 2.3 | 2.5 | 1.9 | 28 of 135 | 29.4 (guzik+mac+ryle) |
| 24 | 2-john | 1 | 13 | 40 | 307 | 2.46 | 26.92 | 0 | 0 | 0 of 0 | 3 | 3 | 3 | 0 of 2 | 13 (mhc) |
| 25 | luke | 24 | 1151 | 37 | 214 | 1.11 | 9.28 | 7.5 | 6.5 | 8 of 155 | 2.4 | 2.2 | 1.9 | 10 of 88 | 30.2 (guzik+mac) |
| 26 | philemon | 1 | 25 | 34 | 211 | 1.24 | 9.2 | 8 | 1 | 0 of 1 | 10 | 2 | 2 | 1 of 6 | 19 (guzik+mac) |
| 27 | 3-john | 1 | 15 | 34 | 284 | 2.33 | 20 | 0 | 0 | 0 of 0 | 1 | 3 | 3 | 0 of 2 | 10 (mhc) |


All 27 books: every verse covered by the deep study; 0 em-dashes; 0 uses of Strong's numbers; a handful of etymology notes (for example an English derivative) that are harmless but add nothing.

## 5. Findings per book

Notes marked *(sample)* come from a close reading; the others from the measurements and targeted searches.

| Book | Accurate and strong | Needs work |
|---|---|---|
| Matthew | Careful structure; fair treatment of the rock of 16:18 and the genealogy problems *(sample)*; confession references all fit *(checked)*. | Lowest Greek density of the large books; 7 of 204 OT entries compare LXX/MT although Matthew's formula quotations depend on it (2:15, 2:18, 2:23, 8:17, 12:18–21, 13:35, 21:5, 27:9–10); 28 unverified modern-scholar entries; aspect overreading in 6:10 (ἐλθέτω) and 6:33; textual notes not tied to editions; key grammar missed (for example the feminine relative ἐξ ἧς in 1:16). |
| Mark | Good historical background; Mark 13 views presented fairly *(sample)*. | 0 of 113 OT entries compare LXX/MT (1:2–3 combines Exod 23:20, Mal 3:1 and Isa 40:3); Greek per verse low; Mark's style (καὶ εὐθύς, historic present, intercalated stories) needs syntax notes. |
| Luke | Parables handled with restraint *(sample, ch. 16)*; the Quirinius problem (2:2) is named and discussed with Josephus *(checked)*. | Lowest note density per verse in the NT; Luke's Septuagintal style and the infancy hymns need LXX comparison. |
| John | Strong on views (6:44 drawing, 6:51–58, 21:15–17 ἀγαπάω/φιλέω handled cautiously) *(sample)*; 1:18 μονογενὴς θεός variant already explained with the papyri and uncials *(checked)*. | 20 "present = continuous" notes to review; 2 of 159 OT entries compare the Hebrew text. |
| Acts | Strongest text-critical coverage; Acts 15 / Galatians 2 options laid out well *(sample)*. | 7 of 216 OT entries compare LXX/MT (Acts 2, 7, 13, 15 quote the LXX); 21 modern-scholar entries. |
| Romans | Romans 9 treated with real exegesis, with Origen, Augustine, Calvin and Arminius *(sample)*; 9:5 punctuation discussed. | 27 modern-scholar history entries (many on the New Perspective) need source status. |
| 1 Corinthians | 11:2–16 views fair and complete *(sample)*. | Low density for its size; the κεφαλή discussion cites one LXX example (Judg 11:11) and should list the occurrences it rests on. |
| 2 Corinthians | Adequate; 10 of 44 OT entries compare LXX or MT. | Low Greek per verse. |
| Galatians | Strong on 3:10–16 *(sample)*; Lightfoot cited correctly in substance. | 3:10–13 quotes Deut 27:26, Hab 2:4, Lev 18:5, Deut 21:23: the LXX/MT differences carry weight and are not shown. |
| Ephesians | 1:4 election, 1:13 sealing, 1:23 views fair *(sample)*. | One imprecision: it says Van Dyke "and the Textus Receptus read" «إذ آمنتم» at 1:13, but the Greek (πιστεύσαντες) is the same in all editions; the difference is one of translation, not text. |
| Philippians, Colossians | Adequate, high text-critical mention rate in Colossians. | Lower Greek per verse than the other Pauline letters; to be checked passage by passage. |
| 1–2 Thessalonians | Adequate. | 1 Thessalonians: 0 of 19 OT entries compare LXX/MT. |
| 1–2 Timothy, Titus | Adequate; Titus 2:13 discusses the Granville Sharp construction. | Low OT text-form comparison; history entries need source status. |
| Philemon | Views on Onesimus's status fair *(sample)*. | Few OT or history entries (natural); per-verse notes thin. |
| Hebrews | Strongest book: 31 of 63 OT entries compare LXX/MT; warning passages (6:4–6) presented with Reformed, Arminian and other views *(sample)*. | Keep as model; check 2 modern-scholar entries. |
| James | 2:14–26 and Paul handled well *(sample)*. | — |
| 1–2 Peter, Jude | Dense. | 1 Peter compares the LXX often (8 of 27); Jude's 8 OT entries compare none. |
| 1–3 John | Adequate; 1 John 5:7–8 (the Johannine comma, present in Van Dyke) is explained with the manuscript and patristic evidence *(checked)*. | 0 of 14 OT entries compare LXX/MT; no modern-scholar risk. |
| Revelation | Four millennial views set out fairly, Augustine and Warfield cited correctly in substance *(sample, ch. 20)*. | **0 of 179 OT entries compare LXX/MT**, although Revelation's imagery depends on Daniel, Ezekiel, Zechariah and Isaiah; no commentator voices at all. |

## 6. Problems to fix everywhere (revision checklist)

1. For every history entry: record consultation status in `NT_SOURCE_REGISTER.md`. Keep entries for sources read in this project; for others, keep only well-documented positions and mark them as not directly consulted, or move the work to "further reading".
2. For every OT quotation: show the MT, the LXX (Rahlfs) and the NT Greek, state the differences, then the use.
3. For every textual note: cite the editions (NA28, SBLGNT, WH, Robinson-Pierpont) from the SBLGNT apparatus, and say whether Van Dyke follows the Byzantine/TR reading.
4. Add syntax where the interpretation turns on it; remove aspect claims the grammar cannot carry.
5. Add the Reformed assessment with exact confession paragraphs where a chapter raises the doctrine, and close every controversy with the preferred view and the reason.
