# BIBLE_QUALITY_AUDIT.md: Baseline audit (11 December 2026)

This is the baseline audit required by section 14 of the Master Project Mandate (steps 1 to 9). It records what exists, how it was checked, how deeply each book was sampled, and what falls short of the mandate. It does not revise any study content.

## 1. Snapshot

| Item | Value |
|---|---|
| Repository | `RamezGhayes/My-Bible-Project` |
| Default branch | `main` (last commit 16 Nov 2026; 31 books only, 413 chapter studies) |
| Branch audited | `v14` at commit `775a2a63` (11 Dec 2026, 21:12 Cairo time) |
| Why v14 | `CLAUDE.md` names `v14` as the single working branch by the owner's decision of 11 Dec 2026; it contains every content branch (`v12`, `v13`, `v12-ezek`, `v12-jer`, `v12-deut-lam`, `v12-dan-*`, `v12-psalms`, `v12-lam`). It is the only branch with all 66 books and all 1,189 chapters. |
| Concurrent work | Another Claude session was committing Leviticus deep studies and voices to `v14` every few minutes while this audit ran (Lev 1 to 10 done at the snapshot). Numbers for Leviticus will be out of date quickly. |
| This audit's branch | `claude/baseline-audit-nq050x`, branched from `v14@775a2a63`. It adds only the six governance documents. |

## 2. Method and sampling depth

- **Every file, automatically:** all 66 introductions, 1,189 chapter studies, 643 deep studies and 621 voice files were loaded through Node and measured: schema keys, file sizes, bytes per verse, verse coverage of deep studies, counts of Hebrew and Greek characters, confession and covenant vocabulary, `agreed` / `likely` / `debated` tags, and named theologians.
- **Read by hand:** at least one chapter study per book (the `hard`, `christ`, `words` and `views` fields), and the matching deep study where one exists (its `issues` with every view, and its `history` list). Where the mandate names a high-priority passage, that passage was chosen. Files read in full or nearly in full: Genesis intro and chapter 3, Genesis deep 3, Malachi 1 (all four layers), Isaiah 53, Psalm 110, 2 Samuel 7, Joshua 6, Judges 11, Job 38, Jeremiah deep 31 (every unit), Daniel deep 9, Romans deep 9, Hebrews deep 6, Revelation 20 (study and deep), James deep 2. The exact sample for each book is in the table in section 7.
- **Limits:** about 2 to 4 files were read per book out of about 2,400 content files. That is enough to judge the *kind* of study each book has and its main gaps, but not enough to certify any chapter as accurate. The classifications below are provisional. The full per-book audit in mandate section 10 (steps 1 to 3) is still to be done for every book, starting with Genesis.
- **What "complete" means here:** a book is judged against the mandate (18-element introduction, 19-element chapter study where relevant, verified sources, consistent Reformed covenantal framework), not against the project's older standard. By that measure no book is complete yet. That is not a judgement that the existing work is poor: much of it is careful and sound.

## 3. Structure and content schema (verified)

| Path | What it is |
|---|---|
| `site.config.json` | Site identity (`name`, `nameAr`, `tagline`, `verseRef`, `domain`) |
| `data/books.json` | 66 books: `id` (OSIS-style, e.g. `Gen`, `Matt`), `slug`, Arabic `name`, `testament`, `group`, `order`, `chapters`, `verses[]` per chapter |
| `data/bible/<Id>.json` | Van Dyke text, one file per book: `chapters[].verses[] {number, text}` |
| `content/books/<slug>/intro.mjs` | Book introduction |
| `content/books/<slug>/chapters/<n>.mjs` | Chapter study ("khalwa", the accessible layer) |
| `content/books/<slug>/deep/<n>.mjs` | Deep study (verse-by-verse, academic layer) |
| `content/books/<slug>/voices/<n>.mjs` | Commentator voices: Arabic paraphrase plus verbatim English `basis` phrases |
| `content/explain/`, `content/topics/` (incl. `wcf*.mjs`), `content/people/`, `content/library/` | Explainers, doctrinal topics on the Westminster order, people, library |
| `data/sources/` | Commentator source texts: Calvin, Matthew Henry, Gill, Keil and Delitzsch (public domain), plus notes and URLs for Guzik, MacArthur, Hodge, Piper, Ryle, Sproul, Owen |
| `src/build.mjs` (+ `src/v2/*`) | Static site generator; `npm run build` writes `dist/` (7,644 files) |
| `scripts/`, `tools/` | Checks (`check-quotes`, `check-links`, `check-voices`, `check-basis`, `check-deep`, `review-check`) and source and lexicon tools |

**Introduction schema (all 66 identical):** `title, eyebrow, heroVerse, summary, facts[{k,v,tag}], context{before,now,after}, pager, sections[]`. Sections are always: "اقرأ أولاً", "المقدمة والخلفية", "الرسالة ومفاتيحها", "البنية", "اللاهوت", "أصوات من التقليد المُصلَح", "الخلاصة والتأمل"; 16 prophetic books add "المسيح في سفر …" (8 sections).

**Chapter study schema:** always `title, section, where, before, after, pericopes, outline, keyVerse, summary, background, words, links, christ, questions, apply`; usually `hard` (969 of 1,189), `people` (925), `places` (919), `voices` (543), `otQuotes` (391); rarely `parallels` (91) and `views` (29, the covenant-versus-dispensational box).

**Deep study schema:** `lead, flow{intro,units,threads,note}, verses[{r, …, words}], issues[{q, tag, views[], note}], teaches, further`; usually `ot, theology[{t, r, d, reformed}], history[{n, y, w, d}]`, and `background`. 31 early files use `nt, doctrine, theologians` instead.

**Voices schema:** array of `{r, k, at?, p, basis[]}` where `k` is the commentator key. Entries by key: Guzik 2,508; Calvin 2,363; MacArthur 2,131; Matthew Henry 1,676; Keil and Delitzsch 1,483; Gill 853; Ryle 408; Hodge 158; Sproul 75; Piper 50; Owen 20.

**Certainty tags:** `agreed`, `likely`, `debated` on facts, hard questions and issues.

## 4. Bible text and the Scripture-reference mechanism

**Text.** `data/bible/` holds 66 files, 1,189 chapters and 31,104 verses. Every book's chapter count and every chapter's verse count match `data/books.json` exactly; verse numbering is continuous; no verse is empty; every verse is fully pointed (no verse has fewer than 40% of its letters carrying diacritics). Since the first import (13 Nov 2026, commit `b695d5a4`) the text has changed in exactly three verses, all on 17 Nov (commit `e53d15d4`): a stray space inside a word was removed in Gen 47:9 ("وَ رَدِيَّةً" to "وَرَدِيَّةً"), Matt 14:21 ("وَٱلْآ كِلُونَ" to "وَٱلْآكِلُونَ") and Col 4:18 ("وَ أُنِسِمُسَ" to "وَأُنِسِمُسَ"). No letter or diacritic changed. The text was not compared against an external copy of Van Dyke in this audit, because the import's original source is not recorded in the repository.

**Reference mechanism.** `src/lib.mjs` `parseRef()` accepts `Book.Chapter`, `Book.Chapter.Verse` or `Book.Chapter.Verse-Verse` (e.g. `Matt.5.3-12`), with OSIS-style book ids from `data/books.json`; lists such as `Gen.12.3;22.18` are not supported (use arrays). It throws on an unknown book or an out-of-range chapter or verse, so the build fails on a bad reference. `verses()` / `verseText()` pull the text from `data/bible`, `refLabel()` renders Arabic labels with Arabic-Indic digits, and `refHref()` links to `book/<slug>/<ch>.html#v<verse>`.

**How study content actually cites Scripture.** Three ways coexist:
1. Reference fields (`heroVerse`, `keyVerse`, `links[].ref`, deep `verses[].r`) go through `parseRef`.
2. Inline verbatim quotations in «» with an Arabic reference in brackets. `check-quotes.mjs` confirms every «» quotation of three or more words is word-for-word Van Dyke (56,473 checked, 0 failures).
3. Unmarked paraphrase or near-quotation of Scripture: e.g. `outline[].t` in Genesis 3 retells verses almost word for word, and `links[].d` restates the linked verse. These are not checked by any script.

The mandate says "Never manually reproduce Scripture quotations in study content." Practices 2 and 3 conflict with that sentence as written. Practice 2 is a long-standing, machine-checked owner decision. This needs Golden's decision (see section 9, D3) before any book is revised.

## 5. Validation baseline (before any change)

Run on `v14@775a2a63` with Node 22.

| Command | Result |
|---|---|
| `npm run build` | Pass: 7,644 files built (atlas 3,006 people; 36,321 cross references) |
| `node scripts/check-quotes.mjs` | Pass: 56,473 quotations, 0 not found verbatim |
| `node scripts/check-links.mjs` | Pass: 144,779 links, 0 broken |
| `node scripts/check-voices.mjs` | Pass: 11,725 entries, 0 problems |
| `node scripts/check-basis.mjs <slug>` (all 51 books with voices) | Pass: 0 problems in every book. 15 NT books have 0 basis phrases because their voices are Guzik and MacArthur, whose text is not held, so nothing is checked for them |
| `node scripts/check-deep.mjs` | Pass with a caveat: 643 deep files, 0 problems, but **0 Greek or Hebrew words checked**, because the lexicon data (`tools/deep/setup.sh`) is not installed here. That setup runs `pip install betacode`, so it was not run without the owner's yes |
| `node scripts/review-check.mjs content` | Fails: 2,596 files, 21 problems, all "contains an em dash". All 21 are inside verbatim English Calvin `basis` phrases (e.g. Mark voices 1, Joel voices 1), which `check-basis` requires to be exact. This is a conflict between two checks, not a content error |

All of these results were already there before this branch. This branch adds only Markdown files at the repository root and changes no checked file.

## 6. Inventory totals

| Layer | Files | Books complete | Gaps |
|---|---|---|---|
| Introductions | 66 / 66 | 66 | none missing |
| Chapter studies | 1,189 / 1,189 | 66 | none missing |
| Deep studies | 643 / 1,189 | 51 | Leviticus 11 to 27; all of Numbers, Joshua, Judges, 1 and 2 Samuel, 1 and 2 Kings, 1 and 2 Chronicles, Ezra, Nehemiah, Job, Psalms, Isaiah (546 chapters) |
| Commentator voices | 621 / 1,189 | 50 | the same books as deep, plus Revelation 1 to 22 (568 chapters) |

Depth per verse (bytes of source per verse, a rough size signal only): deep studies range from 575 (Ezekiel) and 779 (Jeremiah) to 2,000 to 2,800 in most NT books and 4,357 in Jonah. Study-only books have 258 (1 Kings) to 496 (Psalms) bytes per verse, with usually 2 Hebrew words and no commentator voice per chapter.

## 7. Per-book inventory and classification

Hebrew/Greek columns count Hebrew characters for OT books and Greek characters for NT books, in the study layer and the deep layer.

| # | Book | Chapters | Intro | Study files | Deep files | Voice files | Hebrew/Greek chars (study / deep) | Sampled (read) | Baseline classification |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Genesis (`genesis`) | 50 | 34 KB | 50/50 | 50/50 | 50/50 | 2861 / 23844 Heb | intro (facts, sections); ch 3 (all fields); deep 3 (lead, issues, theology, history); ch+deep 15 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 2 | Exodus (`exodus`) | 40 | 36 KB | 40/40 | 40/40 | 40/40 | 2672 / 20850 Heb | ch+deep 20 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 3 | Leviticus (`leviticus`) | 27 | 30 KB | 27/27 | 10/27 | 10/27 | 1298 / 6186 Heb | ch 16 | Incomplete (deep and voices 1-10 of 27; work in progress on v14) |
| 4 | Numbers (`numbers`) | 36 | 28 KB | 36/36 | 0/36 | 0/36 | 1675 / 0 Heb | ch 21 | Superficial (study layer only; no deep study, no commentator voices) |
| 5 | Deuteronomy (`deuteronomy`) | 34 | 22 KB | 34/34 | 34/34 | 34/34 | 1244 / 13656 Heb | ch+deep 6 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 6 | Joshua (`joshua`) | 24 | 22 KB | 24/24 | 0/24 | 0/24 | 285 / 0 Heb | ch 1, ch 6 | Superficial (study layer only; no deep study, no commentator voices) |
| 7 | Judges (`judges`) | 21 | 22 KB | 21/21 | 0/21 | 0/21 | 440 / 0 Heb | ch 2, ch 11 | Superficial (study layer only; no deep study, no commentator voices) |
| 8 | Ruth (`ruth`) | 4 | 20 KB | 4/4 | 4/4 | 4/4 | 82 / 5204 Heb | ch+deep 4 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 9 | 1 Samuel (`1-samuel`) | 31 | 22 KB | 31/31 | 0/31 | 0/31 | 576 / 0 Heb | ch 16 | Superficial (study layer only; no deep study, no commentator voices) |
| 10 | 2 Samuel (`2-samuel`) | 24 | 22 KB | 24/24 | 0/24 | 0/24 | 452 / 0 Heb | ch 7 | Superficial (study layer only; no deep study, no commentator voices) |
| 11 | 1 Kings (`1-kings`) | 22 | 20 KB | 22/22 | 0/22 | 0/22 | 479 / 0 Heb | ch 8 | Superficial (study layer only; no deep study, no commentator voices) |
| 12 | 2 Kings (`2-kings`) | 25 | 21 KB | 25/25 | 0/25 | 0/25 | 573 / 0 Heb | ch 17 | Superficial (study layer only; no deep study, no commentator voices) |
| 13 | 1 Chronicles (`1-chronicles`) | 29 | 21 KB | 29/29 | 0/29 | 0/29 | 632 / 0 Heb | ch 17 | Superficial (study layer only; no deep study, no commentator voices) |
| 14 | 2 Chronicles (`2-chronicles`) | 36 | 21 KB | 36/36 | 0/36 | 0/36 | 961 / 0 Heb | ch 7 | Superficial (study layer only; no deep study, no commentator voices) |
| 15 | Ezra (`ezra`) | 10 | 19 KB | 10/10 | 0/10 | 0/10 | 229 / 0 Heb | ch 9 | Superficial (study layer only; no deep study, no commentator voices) |
| 16 | Nehemiah (`nehemiah`) | 13 | 20 KB | 13/13 | 0/13 | 0/13 | 394 / 0 Heb | ch 8 | Superficial (study layer only; no deep study, no commentator voices) |
| 17 | Esther (`esther`) | 10 | 19 KB | 10/10 | 10/10 | 10/10 | 290 / 3004 Heb | ch+deep 4 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 18 | Job (`job`) | 42 | 23 KB | 42/42 | 0/42 | 0/42 | 957 / 0 Heb | ch 19, ch 38 | Superficial (study layer only; no deep study, no commentator voices) |
| 19 | Psalms (`psalms`) | 150 | 26 KB | 150/150 | 0/150 | 0/150 | 5595 / 0 Heb | ch 22, ch 110 | Superficial (study layer only; no deep study, no commentator voices) |
| 20 | Proverbs (`proverbs`) | 31 | 25 KB | 31/31 | 31/31 | 31/31 | 560 / 27022 Heb | ch+deep 8 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 21 | Ecclesiastes (`ecclesiastes`) | 12 | 20 KB | 12/12 | 12/12 | 12/12 | 234 / 4577 Heb | ch+deep 12 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 22 | Song of Songs (`song-of-songs`) | 8 | 20 KB | 8/8 | 8/8 | 8/8 | 229 / 5335 Heb | ch+deep 8 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 23 | Isaiah (`isaiah`) | 66 | 27 KB | 66/66 | 0/66 | 0/66 | 1129 / 0 Heb | intro (authorship), ch 7, ch 53 | Superficial (study layer only; no deep study, no commentator voices) |
| 24 | Jeremiah (`jeremiah`) | 52 | 25 KB | 52/52 | 52/52 | 52/52 | 1898 / 26205 Heb | intro (LXX), deep 31 (all units), ch+deep 31 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 25 | Lamentations (`lamentations`) | 5 | 23 KB | 5/5 | 5/5 | 5/5 | 219 / 2393 Heb | ch+deep 3 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 26 | Ezekiel (`ezekiel`) | 48 | 22 KB | 48/48 | 48/48 | 48/48 | 2154 / 12212 Heb | ch+deep 36 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 27 | Daniel (`daniel`) | 12 | 21 KB | 12/12 | 12/12 | 12/12 | 372 / 10594 Heb | intro (date), ch+deep 7, deep 9 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 28 | Hosea (`hosea`) | 14 | 17 KB | 14/14 | 14/14 | 14/14 | 690 / 4886 Heb | ch+deep 11 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 29 | Joel (`joel`) | 3 | 17 KB | 3/3 | 3/3 | 3/3 | 131 / 580 Heb | ch+deep 2 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 30 | Amos (`amos`) | 9 | 18 KB | 9/9 | 9/9 | 9/9 | 526 / 5531 Heb | ch+deep 9 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 31 | Obadiah (`obadiah`) | 1 | 20 KB | 1/1 | 1/1 | 1/1 | 28 / 1614 Heb | ch+deep 1 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 32 | Jonah (`jonah`) | 4 | 31 KB | 4/4 | 4/4 | 4/4 | 244 / 3481 Heb | ch+deep 2 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 33 | Micah (`micah`) | 7 | 18 KB | 7/7 | 7/7 | 7/7 | 455 / 4581 Heb | ch+deep 5 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 34 | Nahum (`nahum`) | 3 | 16 KB | 3/3 | 3/3 | 3/3 | 106 / 405 Heb | ch+deep 1 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 35 | Habakkuk (`habakkuk`) | 3 | 18 KB | 3/3 | 3/3 | 3/3 | 140 / 558 Heb | ch+deep 2 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 36 | Zephaniah (`zephaniah`) | 3 | 16 KB | 3/3 | 3/3 | 3/3 | 143 / 524 Heb | ch+deep 3 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 37 | Haggai (`haggai`) | 2 | 21 KB | 2/2 | 2/2 | 2/2 | 68 / 2167 Heb | ch+deep 2 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 38 | Zechariah (`zechariah`) | 14 | 18 KB | 14/14 | 14/14 | 14/14 | 974 / 7173 Heb | ch+deep 12 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 39 | Malachi (`malachi`) | 4 | 17 KB | 4/4 | 4/4 | 4/4 | 193 / 623 Heb | intro, ch 1, deep 1, voices 1 (model files); ch+deep 3 | Incomplete, partly superficial (all layers, but deep study thin and drawn only from 4 public-domain commentators) |
| 40 | Matthew (`matthew`) | 28 | 42 KB | 28/28 | 28/28 | 28/28 | 1181 / 24481 Grk | ch+deep 5 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 41 | Mark (`mark`) | 16 | 34 KB | 16/16 | 16/16 | 16/16 | 743 / 17550 Grk | ch+deep 13 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 42 | Luke (`luke`) | 24 | 32 KB | 24/24 | 24/24 | 24/24 | 1119 / 26243 Grk | ch+deep 24 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 43 | John (`john`) | 21 | 36 KB | 21/21 | 21/21 | 21/21 | 931 / 25183 Grk | ch+deep 6 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 44 | Acts (`acts`) | 28 | 33 KB | 28/28 | 28/28 | 28/28 | 1632 / 47429 Grk | ch+deep 15 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 45 | Romans (`romans`) | 16 | 40 KB | 16/16 | 16/16 | 16/16 | 695 / 19184 Grk | ch+deep 5, deep 9 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 46 | 1 Corinthians (`1-corinthians`) | 16 | 35 KB | 16/16 | 16/16 | 16/16 | 662 / 16146 Grk | ch+deep 11 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 47 | 2 Corinthians (`2-corinthians`) | 13 | 27 KB | 13/13 | 13/13 | 13/13 | 706 / 12903 Grk | ch+deep 5 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 48 | Galatians (`galatians`) | 6 | 39 KB | 6/6 | 6/6 | 6/6 | 274 / 7177 Grk | ch+deep 3 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 49 | Ephesians (`ephesians`) | 6 | 32 KB | 6/6 | 6/6 | 6/6 | 317 / 8327 Grk | ch+deep 2 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 50 | Philippians (`philippians`) | 4 | 28 KB | 4/4 | 4/4 | 4/4 | 155 / 5189 Grk | ch+deep 2 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 51 | Colossians (`colossians`) | 4 | 28 KB | 4/4 | 4/4 | 4/4 | 227 / 5434 Grk | ch+deep 1 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 52 | 1 Thessalonians (`1-thessalonians`) | 5 | 26 KB | 5/5 | 5/5 | 5/5 | 287 / 4379 Grk | ch+deep 4 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 53 | 2 Thessalonians (`2-thessalonians`) | 3 | 23 KB | 3/3 | 3/3 | 3/3 | 176 / 2421 Grk | ch+deep 2 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 54 | 1 Timothy (`1-timothy`) | 6 | 29 KB | 6/6 | 6/6 | 6/6 | 318 / 7496 Grk | ch+deep 2 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 55 | 2 Timothy (`2-timothy`) | 4 | 27 KB | 4/4 | 4/4 | 4/4 | 219 / 4786 Grk | ch+deep 3 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 56 | Titus (`titus`) | 3 | 25 KB | 3/3 | 3/3 | 3/3 | 147 / 2228 Grk | ch+deep 2 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 57 | Philemon (`philemon`) | 1 | 20 KB | 1/1 | 1/1 | 1/1 | 79 / 769 Grk | ch+deep 1 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 58 | Hebrews (`hebrews`) | 13 | 31 KB | 13/13 | 13/13 | 13/13 | 921 / 21056 Grk | deep 6, ch+deep 10 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 59 | James (`james`) | 5 | 28 KB | 5/5 | 5/5 | 5/5 | 282 / 7808 Grk | deep 2 (issues), ch 2 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 60 | 1 Peter (`1-peter`) | 5 | 27 KB | 5/5 | 5/5 | 5/5 | 360 / 7399 Grk | ch+deep 3 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 61 | 2 Peter (`2-peter`) | 3 | 25 KB | 3/3 | 3/3 | 3/3 | 214 / 4671 Grk | ch+deep 1 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 62 | 1 John (`1-john`) | 5 | 28 KB | 5/5 | 5/5 | 5/5 | 313 / 4497 Grk | ch+deep 5 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 63 | 2 John (`2-john`) | 1 | 19 KB | 1/1 | 1/1 | 1/1 | 41 / 585 Grk | ch+deep 1 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 64 | 3 John (`3-john`) | 1 | 19 KB | 1/1 | 1/1 | 1/1 | 55 / 671 Grk | ch+deep 1 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 65 | Jude (`jude`) | 1 | 24 KB | 1/1 | 1/1 | 1/1 | 71 / 1873 Grk | ch+deep 1 | Incomplete (all layers present and generally sound; needs targeted revision to the mandate standard) |
| 66 | Revelation (`revelation`) | 22 | 36 KB | 22/22 | 22/22 | 0/22 | 1438 / 17806 Grk | ch 20 (views), deep 20, ch+deep 13 | Incomplete (no commentator voices; otherwise full layers) |

### Reading the classification

- **Incomplete (all layers, generally sound):** Genesis, Exodus, Ruth, Daniel, Obadiah, Jonah, Haggai and the NT books. The samples read were careful: they name the Reformed position, set out the main alternatives with their arguments, and use the certainty tags honestly (e.g. Romans 5:12 lists the federal, realist, Eastern Orthodox and Pelagian readings; Hebrews 6 names the Reformed reading as the site's and gives the Arminian and other readings fairly). They fall short of the mandate mainly on the academic apparatus (section 8) rather than on accuracy.
- **Incomplete, partly superficial:** these books were written quickly in December on the "Malachi model": the deep study covers every verse, but in wide units drawn almost entirely from Calvin, Matthew Henry, Gill and Keil and Delitzsch. Key passages are thin. Jeremiah 31:31 to 34, the New Covenant, has about 1,700 characters in the deep study and no issue on its use in Hebrews 8 or on continuity and discontinuity; Ezekiel 36 has one issue; the Jeremiah introduction never mentions that the Septuagint text of Jeremiah is markedly shorter and orders the oracles against the nations differently.
- **Superficial:** the study layer only (the accessible "khalwa"), usually 7 to 10 KB per chapter with about 2 Hebrew words, one hard question and no commentator voice. The writing is sound and pastoral, but there is no verse-by-verse exegesis, almost no textual or historical apparatus, and priority passages are treated like any other chapter (Isaiah 7 and 53, Psalms 2, 22 and 110, 2 Samuel 7, Job 1 to 2 and 38 to 42 all fall here).
- **Inaccurate:** no book was found to be inaccurate as a whole in the samples. Individual errors found are logged in section 10.
- **Missing:** no book or chapter file is missing; missing layers are listed in section 6.

## 8. Findings against the mandate (cross-cutting)

1. **The project's founding rule on covenant and dispensational theology conflicts with the mandate.** Principle 4 in `PROJECT-LOG.md` and the `views` box present "لاهوت العهد" and "اللاهوت التدبيري" side by side and close with "ما نتفق عليه" (what we agree on). "ما نتفق عليه" appears about 850 times across the site (106 in Genesis alone), and dispensational readings are given as one of the options in, for example, Amos 9 and 1 Thessalonians 4. The mandate says Reformed theology is not "one optional perspective among equally authoritative theological systems". Most samples already name the Reformed reading as the site's, so the change is mainly one of framing, but it touches every book. Owner decision D1.
2. **Covenant theology is present but not yet a framework.** "عهد النعمة" appears 170 times, but "عهد الأعمال" only 23 times in the whole site (8 in Genesis, 0 in Galatians). Vos is named a few dozen times, mostly in Genesis, Exodus, the Gospels and Acts; Kline 13 times (10 in Genesis); the name Robertson 9 times in all (O. Palmer or A. T.); Bavinck 22 times; Witsius 3, Horton 3 and Fairbairn 9 times; Gaffin about 20 times under various spellings. The Noahic, Abrahamic, Mosaic, Davidic and New Covenant administrations are discussed where the text raises them, but not tied into one unified, distinguished account.
3. **The project's source rule and the mandate's source list are in tension.** `CLAUDE.md` section 3 forbids any source outside the repository and anything from memory; deep studies and voices are built from four public-domain commentators fetched into `data/sources` and checked phrase by phrase. The mandate asks for BHS, BHQ, HALOT, BDB, Waltke and O'Connor, NA28, BDAG, NICOT, NICNT, Pillar and modern Reformed theologians. Almost all of these are copyrighted and are not held in the repository, so they cannot be "directly consulted" here. The source register therefore marks them as bibliographic references only. The owner needs to decide how modern scholarship may be used (D2).
4. **Most NT commentator voices are from non-Reformed or copyrighted modern sources.** Guzik (2,508 entries) and MacArthur (2,131) together supply most NT voices. Guzik writes from a Calvary Chapel background and MacArthur holds a dispensational premillennial eschatology, so both need a "not the site's position" note where they diverge. Their text is not held, so `check-basis` cannot verify those paraphrases.
5. **Book introductions cover about 11 of the mandate's 18 elements.** Present in every intro: identity and place in the canon, author and date (with a certainty tag), setting, genre (in `facts`), structure, themes and message, theology, Reformed voices, and summary. Usually missing or brief: original audience as its own topic, the covenant framework, the book's position in redemptive history, the relationship to the rest of Scripture as a section, difficult interpretive questions, major scholarly disagreements, and a bibliography with verification status. Authorship debates are present in some intros (Genesis covers the documentary hypothesis; Isaiah and Daniel name the critical dating) but not systematically.
6. **Hebrew and Greek work is uneven and was not machine-checked here.** OT study-only books average about 2 Hebrew words per chapter. Transliteration is inconsistent: 222 files use the letter "ڤ" and 121 use "پ", which are not standard Arabic letters. `check-deep` verified 0 words in this environment (see section 5).
7. **Textual criticism is handled well in the NT and thinly in the OT.** NT deep studies flag Van Dyke's Byzantine readings (e.g. 1 John 5:7 to 8, Acts 15:34, John 6:69). OT studies rarely discuss the Masoretic Text against the Septuagint or the Dead Sea Scrolls (only a handful of OT files mention the Dead Sea Scrolls: the Job and Ecclesiastes introductions and Psalms 22 and 145).
8. **Typology is not graded.** The mandate's five levels (explicit prophecy, typology established by Scripture, canonical pattern, broader implication, speculative allegory) are not marked. The samples mostly use NT warrant (e.g. Numbers 21 with John 3), but some "christ" paragraphs draw connections without stated warrant (e.g. Joshua 6: "the ark at the centre", Judges 11: Jephthah's daughter and the only Son). These need grading during each book's audit.
9. **Two audiences, one site.** The project log defines the reader as "the ordinary Arabic reader, not the academic". The mandate asks for an academic research library. The present split already allows both: the chapter study can stay accessible while the deep study and the introduction carry the academic standard. Owner decision D4.
10. **Governance documents existed in another form.** `CLAUDE.md` (session rules, branch, sources, order of work), `docs/HANDOFF.md`, `docs/AUDIT.md` (a review procedure with an empty progress section), `docs/COMMENTARY-PROGRESS.md` and `PROJECT-LOG.md` cover parts of the mandate's governance. None is an equivalent of the six `BIBLE_*.md` files, so those were created. They point to the existing files and do not replace them. `CLAUDE.md` still governs branch and session rules.

## 9. Decisions needed from the owner before Genesis revision

| # | Decision | Why it matters |
|---|---|---|
| D1 | Retire the "two views and what we agree on" rule for covenant versus dispensational theology, in favour of: the Reformed reading stated as the site's position, with dispensational and other readings described fairly as alternatives | Touches about 850 notes and the `views` box on every book |
| D2 | How modern scholarship may be used: keep "repository sources only", or allow web-verified sources recorded in the source register with a verification status, and allow standard reference works to be cited as bibliographic references without page numbers | Decides whether BHS, HALOT, NICOT and the like can appear at all |
| D3 | Scripture in study content: keep verbatim «» quotations checked against Van Dyke (current practice), or move to references only. Either way, stop unmarked near-quotations in `outline` and `links` | The mandate's wording forbids current practice |
| D4 | Confirm the layer roles: chapter study stays accessible; deep study and introduction carry the academic standard | Decides where new material goes without redesigning pages |
| D5 | Whether the Guzik and MacArthur voices stay, are labelled, or are replaced by Reformed public-domain voices | Theological identity of the NT voices |
| D6 | Permission to run `tools/deep/setup.sh` (it installs the Python package `betacode`) so Hebrew and Greek words are machine-checked | `check-deep` currently checks no words |
| D7 | Branch: revision work to go on `v14` with the other session, or on a separate branch merged in later | Another session is writing Leviticus on `v14` now |

## 10. Accuracy and consistency issues logged (to fix in each book's audit)

| Where | Issue | Status |
|---|---|---|
| Joshua 6, `words` (חֵרֶם) | Says the Arabic word «حرام» comes from the Hebrew. The two are cognates from a shared Semitic root; neither comes from the other | Open |
| Jeremiah intro | No mention of the shorter Septuagint text of Jeremiah and its different order of the oracles against the nations | Open |
| Jeremiah deep 31 | New Covenant (31:31 to 34) given about 1,700 characters; no issue on Hebrews 8 or on the Reformed paedobaptist and Baptist readings of "they shall all know me" | Open |
| Ezekiel deep 36 | One issue only for a priority passage (36:25 to 27) | Open |
| Proverbs deep 8 | `history` list is empty | Open |
| 21 voice files | Em dash inside verbatim Calvin `basis` text flagged by `review-check` | Tool conflict; needs a rule |
| 222 / 121 files | Transliteration uses "ڤ" and "پ" | Needs a transliteration standard (see methodology) |
| Isaiah, Psalms, 2 Samuel, Job | Priority passages (Isa 7, 9, 11, 40, 52 to 53, 55, 61; Ps 2, 8, 16, 22, 45, 72, 89, 110, 118; 2 Sam 7; Job 1 to 2, 38 to 42) have no deep study | Open |
| Revelation | No commentator voices for any chapter | Open |
