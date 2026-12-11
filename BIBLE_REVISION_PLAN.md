# BIBLE_REVISION_PLAN.md: Plan for the Reformed research library (66 books)

Governs the content revision required by the Master Project Mandate. Branch and session rules stay in `CLAUDE.md`; this plan does not override them. Read with `BIBLE_QUALITY_AUDIT.md` (baseline), `BIBLE_RESEARCH_METHODOLOGY.md` (how), `BIBLE_SOURCE_REGISTER.md` (sources), `BIBLE_THEOLOGICAL_GLOSSARY.md` (terms) and `BIBLE_PROGRESS.md` (status).

## 1. Scope

- All 66 books of the Protestant canon: introduction, every chapter study, every deep study and every commentator-voice file.
- Out of scope unless the owner adds them: Bible text (`data/bible/`, never altered), UI and design, URLs and navigation, dependencies, explainers, topics, people and library pages.

## 2. What each existing layer is for

The site already has the layers the mandate needs. Revision fills them; it does not add page types. (Owner decision D4 confirms this.)

| Layer | File | Role under the mandate |
|---|---|---|
| Book introduction | `intro.mjs` | The academic introduction. Must cover the 18 elements of mandate section 6. New material goes into the existing `sections[]` and `facts[]` (e.g. a section for "difficult questions and scholarly disagreements" and one for "bibliography and sources"), keeping the schema. |
| Chapter study | `chapters/<n>.mjs` | The accessible study for the ordinary reader. Must be accurate, Reformed and Christ-centred with warrant, but stays readable. Not the place for the academic apparatus. |
| Deep study | `deep/<n>.mjs` | The academic exegesis: every verse covered, original language, textual issues, history of interpretation, alternatives, covenant and biblical-theological synthesis, Reformed doctrine (mandate section 7, items 1 to 19). |
| Commentator voices | `voices/<n>.mjs` | Verified paraphrases of named commentators, each with verbatim `basis` phrases checked against the held source text. |

## 3. Order of work

Books are revised strictly in the mandate's order (Genesis to Revelation). One book at a time; the next book starts only when the current one has no unresolved critical issue.

Exception handling:
- **Leviticus** is being written (deep studies and voices) by another session on `v14`. When the revision reaches Leviticus, that work is audited like any other existing content.
- Books with no deep study (Numbers, Joshua to Nehemiah, Job, Psalms, Isaiah) need the deep layer written, not only revised. They are the largest pieces of work: 546 deep studies in all.

## 4. Steps for every book (mandate section 10)

1. **Inspect** every file of the book (`ls content/books/<slug>/{chapters,deep,voices}`), and fetch the commentator sources (`node tools/sources/fetch.mjs <slug>`).
2. **Audit the introduction** against the 18 elements (checklist in the methodology). Record each element as present, weak or missing.
3. **Audit every chapter** (study, deep and voices) against the chapter checklist in the methodology. Record findings per chapter in `BIBLE_PROGRESS.md`; set status 2.
4. **List missing or weak exegesis**, priority passages first.
5. **Research** the original text and historical setting (status 3).
6. **Research** the Reformed interpretations and the intramural differences.
7. **Compare** the main scholarly alternatives, non-Reformed included, labelled as such.
8. **Revise** (status 4): preserve what is accurate and developed; change only what needs changing; never remove working content to simplify.
9. **Verify** every citation and reference against the source register; no page number unless verified (status 7).
10. **Arabic editorial review** (status 8).
11. **Technical validation** (status 9): the full check list in the methodology, all at 0 problems.
12. **Record** results in `BIBLE_PROGRESS.md` and a line in `PROJECT-LOG.md`.
13. **Approve** (status 10) only when every requirement is met.

Commit after each chapter, as `CLAUDE.md` section 6 already requires, so that no work is lost.

## 5. High-priority passages (mandate section 12, plus passages found in the baseline)

OT: Genesis 1 to 3 (3:15), 12, 15, 17, 22; Exodus 12 to 24, 32 to 34; Leviticus 16; Deuteronomy 6, 30; 2 Samuel 7; Psalms 2, 8, 16, 22, 45, 72, 89, 110, 118; Job 1 to 2, 38 to 42; Isaiah 7, 9, 11, 40, 52:13 to 53:12, 55, 61; Jeremiah 31; Ezekiel 36 to 37; Daniel 7, 9; Zechariah 9 to 14.

NT: Matthew 5 to 7, 24 to 25; John 1:1 to 18; John 6; Romans 3:21 to 26; 5:12 to 21; 7:7 to 25; 9 to 11; Galatians 3; Ephesians 1 to 2; Hebrews 6, 10; James 2; Revelation 20 to 22.

Added from the baseline: Genesis 6:1 to 4 and 9 (Noahic covenant); Exodus 3:14; Leviticus 18:5 (with Romans 10 and Galatians 3); Deuteronomy 18:15 to 19; Judges 11 (Jephthah's vow); 1 Samuel 28; Psalm 51; Proverbs 8:22 to 31; Isaiah 6, 42, 49, 50; Hosea 6:7 (covenant with Adam); Hosea 11:1 (Matthew 2:15); Joel 2:28 to 32 (Acts 2); Amos 9:11 to 12 (Acts 15); Habakkuk 2:4; Malachi 3 to 4; Matthew 16:18; John 3; Acts 2; 1 Corinthians 11:17 to 34 and 15; 2 Corinthians 5:21; Philippians 2:5 to 11; Colossians 1:15 to 20; 1 Timothy 2:4; Titus 2:13; 1 Peter 3:18 to 22; 2 Peter 1:4; 1 John 5:7 to 8. A priority passage gets the full chapter checklist, with research beyond the four public-domain commentators wherever owner decision D2 allows it.

## 6. Decisions needed first

See `BIBLE_QUALITY_AUDIT.md` section 9 (D1 to D7). Genesis revision should not start before D1 to D4 and D7 are answered, because they decide what may be written and where.

## 7. Genesis execution plan (book 1)

Genesis already has every layer (intro 34 KB; 50 studies; 50 deep studies about 970 bytes per verse; 50 voice files with 808 verified basis phrases). The work is audit and targeted revision, not rewriting.

1. **Introduction.** Audit the 7 existing sections against the 18 elements. Expected additions: the original audience as its own topic; the covenant framework of Genesis (creation and the covenant of works, 3:15 and the covenant of grace, the Noahic covenant in 6:18 and 9, the Abrahamic covenant in 12, 15 and 17) with the distinctions between administrations; Genesis's place in redemptive history and in the canon; difficult questions (days of creation, the flood's extent, the genealogies, the "sons of God" in 6:1 to 4, the patriarchal chronology); scholarly disagreements, expanding the existing documentary-hypothesis panel; and a bibliography with verification statuses.
2. **Priority chapters first:** 1, 2, 3, then 12, 15, 17, 22, then 6 to 9. For each: full chapter checklist; check every Hebrew word with the lexicon tools (after D6); grade every Christological connection on the five-level scale; check the treatment of the covenant of works and the covenant of grace against WCF 7 and 19 and the intramural Reformed views (e.g. Kline's and Murray's different accounts of the Adamic administration).
3. **Then chapters 4 to 5, 10 to 11, 13 to 14, 16, 18 to 21, 23 to 50** in order, with the same checklist at the depth each passage needs.
4. **Voices:** keep the verified Calvin, Henry, Gill and Keil and Delitzsch entries; add Reformed voices only from sources the register allows.
5. **Glossary:** settle the Arabic terms that Genesis uses first (عهد الأعمال / عهد الحياة, عهد النعمة, الرأس العهدي, الإنجيل الأول) and apply them across the book.
6. **Validation and record:** run every check, update `BIBLE_PROGRESS.md` per chapter, add the Genesis line to `PROJECT-LOG.md`, and mark Genesis approved only when all 50 chapters and the introduction reach status 10.

## 8. Rough size of the whole revision

| Kind of work | Chapters |
|---|---|
| Audit and targeted revision of existing deep studies | 643 |
| New deep studies to write | 546 |
| New voice files to write | 568 |
| Introductions to bring to 18 elements | 66 |
| Chapter studies to audit | 1,189 |

This plan should be revisited after Genesis, using the real time Genesis took.
