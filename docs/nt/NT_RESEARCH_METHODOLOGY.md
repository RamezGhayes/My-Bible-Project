# NT Research Methodology

How every New Testament chapter is researched, written, verified and recorded. This applies the project brief ("Master Execution Prompt", 11 December 2026) to what this repository and this working environment can actually do. Where the two differ, the limit is stated here rather than hidden.

## 1. Principles

1. **The text first.** Every claim starts from the words of the passage in its context. A shorter accurate note beats a longer speculative one.
2. **Say how certain a claim is.** The site already marks claims with three tags; they are used with these meanings:

   | Tag | Site label | Use for |
   |---|---|---|
   | `agreed` | متفق عليه | What the text states explicitly, or what interpreters across traditions accept. |
   | `likely` | الرأي الراجح | What the text strongly implies, or the preferred reading of a disputed point, with the reason given. |
   | `debated` | قضية تفسيرية | Genuinely disputed questions; every option is given with its argument. |

   In the prose, inference and synthesis are marked in words: "النص يقول صراحة"، "يُفهم من السياق"، "استنتاج"، "تركيب لاهوتي من نصوص أخرى". A confession is never used as the proof of an exegetical point; it is cited after the exegesis to show where the Reformed churches stand.
3. **No invented evidence.** No Greek, Hebrew, grammar rule, historical fact, quotation, page number, bibliography or scholarly position is written unless it was checked in a source listed in `NT_SOURCE_REGISTER.md` with its real consultation status.
4. **Disagreement is shown, not hidden.** Each significant controversy gets the options, their textual, grammatical and historical arguments, and the preferred view with the reason. Reformed interpreters who disagree among themselves are shown as such.

## 2. Primary texts and tools (all pinned, all checkable)

Setup once: `bash tools/deep/setup.sh` then `bash tools/nt/setup.sh`. Everything lands in `.gk/` (git-ignored).

| Need | Source | Command |
|---|---|---|
| Arabic text shown on the site | Van Dyke 1865, in `data/bible/` | (the build pulls it from references) |
| Greek text and morphology | SBLGNT with MorphGNT parsing | `node tools/deep/gnt.mjs Matt 1 18 25` |
| Textual variants between editions | SBLGNT apparatus (WH, Tregelles, **NA28**, NIV, Robinson-Pierpont Byzantine) | `node tools/nt/app.mjs Matt 1` |
| Hebrew Old Testament | WLC via OSHB | `node tools/deep/heb.mjs Isa 7 14 14` |
| Septuagint | Rahlfs 1935 (eliranwong edition) | `node tools/nt/lxx.mjs Isa.7.14` |
| Short Greek glosses | Dodson lexicon (public domain) | shown by `gnt.mjs` |
| Word frequencies | SBLGNT lemma counts | `node tools/nt/check-counts.mjs matthew --all` |
| Confessions (exact wording) | Westminster Confession, Larger and Shorter Catechisms (1647 text), Heidelberg, Belgic, Canons of Dort, Second Helvetic | `node tools/nt/conf.mjs wcf 8.2` |
| Calvin, Matthew Henry, Gill | Public-domain texts in `data/sources/` | `node tools/sources/show.mjs matthew 1 18-25` |

**Limits that must be stated, not papered over:**
- **NA28 and UBS5** are not freely available. The Greek discussed is SBLGNT. Where SBLGNT and NA28 differ, the SBLGNT apparatus gives the NA28 reading, so "NA28 reads ..." is only written where the apparatus shows it. The NA28 and UBS5 *apparatus* (manuscript evidence) is not available: statements such as "Sinaiticus and Vaticanus read ..." are only made when another accessible source documents them, and otherwise the note says which editions read what.
- **BDAG, Louw-Nida, Wallace, BDF** cannot be opened here. Lexical meanings are argued from the NT and LXX usage that the tools above show (every occurrence can be listed), not from a lexicon entry the writer has not seen. A lexicon is cited only for a point actually checked in it. LSJ (1940) is freely online and may be consulted directly; when it is, the entry is logged.
- **Modern commentaries** (NICNT, Pillar, BECNT, WBC, AYB, ICC, Hermeneia, Tyndale, REC, ESV EC, EBC) and modern theologians under copyright cannot be read here. They are listed in "further reading" by bibliography only. Their positions are not summarised as if read. Existing summaries of them in the studies are either confirmed from an accessible source, marked as not directly consulted, or removed when wrong.

## 3. Workflow for one chapter

1. **Read the existing chapter files completely**: `chapters/<n>.mjs` (the chapter study), `deep/<n>.mjs` (verse by verse), `voices/<n>.mjs` (commentators). Note in `NT_QUALITY_AUDIT.md` (per-chapter log in `NT_PROGRESS.md`) what is accurate, superficial, unsupported or wrong.
2. **Read the Greek of the whole chapter** with `gnt.mjs`, and the variants with `app.mjs`.
3. **For each Old Testament quotation or clear allusion**: read the Hebrew (`heb.mjs`) and the LXX (`lxx.mjs`) in their own context, compare with the NT Greek, and state the differences and what they show about the author's use.
4. **Read Calvin, Henry and Gill** on the chapter (`show.mjs`), and any other public-domain source used (logged in the register).
5. **Revise**: correct errors, keep what is accurate, add syntax where the meaning turns on it, add the OT text comparison, tie textual notes to the editions, complete the controversies and the Reformed assessment.
6. **Verify**: re-read every changed claim against its source. Run:
   ```
   node scripts/check-deep.mjs content/books/<slug>
   node tools/nt/check-counts.mjs <slug>
   node tools/nt/check-confessions.mjs <slug>
   node scripts/check-voices.mjs
   node src/build.mjs
   node scripts/check-quotes.mjs
   node scripts/check-links.mjs
   ```
7. **Record**: update `docs/nt/progress.json` and regenerate `NT_PROGRESS.md` (`node tools/nt/progress.mjs`); add the sources actually used to the passage log in `NT_SOURCE_REGISTER.md`. Commit.

## 4. Where each kind of content goes (no new fields)

The site's deep-study schema is kept exactly; the build renders these fields and no others.

| Brief requirement | Field |
|---|---|
| Introduction, structure, flow | `flow.intro`, `flow.units`, `flow.threads`, `flow.note` |
| Explanation, syntax, grammar, word order | `verses[].notes` |
| Greek terms (form, lemma, parsing, gloss, contextual meaning, usage in the author) | `verses[].words` (`g`, `l`, `p`, `t`, `d`). Transliteration (SBL style) is added in `d` for the key terms. |
| Interpretive options on one verse | `verses[].views` with `viewsTag` |
| Textual variant affecting the displayed Van Dyke text | `verses[].extra` (`t: 'النص'`) or `issues` |
| Historical and cultural background | `background` (with `tag` where it is a reconstruction) |
| OT context, Hebrew, LXX, NT form, use | `ot[]`: `ctx` (original context + MT + LXX), `use` (the NT form and the differences), `adds` (theological and redemptive-historical significance) |
| Theology, biblical theology, Christology, Reformed assessment | `theology[]` with `reformed` (exact confession paragraph) and `others` |
| Controversies with preferred view | `issues[]` with `views` and `note` (the preferred view and why) |
| History of interpretation | `history[]` (see §6) |
| Synthesis | `teaches[]` |
| Bibliography | `further[]` |

The chapter study (`chapters/<n>.mjs`) is the readable overview for non-specialists; it is corrected where it is wrong and kept consistent with the deep study, but the academic depth goes into the deep study.

## 5. Greek: rules

- Discuss Greek only where it changes understanding.
- Parse from MorphGNT, never from memory; `check-deep` enforces form and lemma.
- **Aspect**: the aorist presents an action as a whole; it does not by itself mean "once for all", "decisive" or "punctiliar". The present presents it as in progress or general; "continuous" is claimed only when the context supports it. The perfect presents a state resulting from a prior action.
- **No root fallacy, no illegitimate totality transfer** (Carson, *Exegetical Fallacies*, is listed by bibliography; the principles are standard and are applied, not quoted). Etymology is mentioned only when the author's usage shows it is live.
- Lexical claims rest on usage that can be shown: occurrences in the author, the NT and the LXX, counted with the tools.
- Transliteration: SBL academic style in Latin letters (for example *dikaios*, *basileia tōn ouranōn*). Greek is always also given in Greek script. Hebrew likewise (*ʿalmâ*).

## 6. History of interpretation and named scholars

- An entry may state what a writer said only if the substance was checked in that writer's text (Calvin, Henry and Gill in the repository; other public-domain texts read online and logged), or in the document itself (creeds, councils).
- Existing entries for works not consulted are kept only if they state a well-documented position, and their work line is marked «(لم يُراجَع مباشرة)» so the reader knows. Entries that are wrong are corrected or removed.
- Modern positions may be described as positions ("قراءة يأخذ بها عدد من المفسرين المعاصرين") without naming a scholar whose book was not read.

## 7. Arabic writing rules (from the repository's CLAUDE.md, unchanged)

- «» only for verbatim Van Dyke (checked automatically). Other quotations in "".
- No em-dash (—). Western digits in source files are converted by the build; keep each file's existing digit style.
- Clear, warm Modern Standard Arabic, no colloquial. Academic precision without needless length or repetition.
- No depiction of Christ in words or images.
- Scripture is cited by reference; the build pulls the text.
