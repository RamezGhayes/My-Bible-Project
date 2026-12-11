# NT Revision Plan

The plan for the deep exegetical and Reformed theological revision of the 27 New Testament books on the site. Companion files: `NT_QUALITY_AUDIT.md` (what is wrong now), `NT_RESEARCH_METHODOLOGY.md` (how each chapter is done), `NT_SOURCE_REGISTER.md` (what was actually read), `NT_THEOLOGICAL_GLOSSARY.md` (fixed terms), `NT_PROGRESS.md` (status of every chapter).

## 1. Scope and limits

- **In scope:** for each NT book, `intro.mjs`, `chapters/<n>.mjs`, `deep/<n>.mjs`, and `voices/<n>.mjs` where they need correcting.
- **Out of scope in this phase:** Old Testament studies, design, build engine. No new content fields; no new dependencies (the NT tools in `tools/nt/` use Node only and read data cloned into the git-ignored `.gk/`).
- **Working branch:** `nt-revision`, branched from `v14` (the branch `CLAUDE.md` names as the main working branch). Changes are reviewed in a draft pull request into `v14` before anything is merged or deployed.

## 2. Order

1. Matthew · 2. Mark · 3. Luke · 4. John · 5. Acts · 6. Romans · 7. 1 Corinthians · 8. 2 Corinthians · 9. Galatians · 10. Ephesians · 11. Philippians · 12. Colossians · 13. 1 Thessalonians · 14. 2 Thessalonians · 15. 1 Timothy · 16. 2 Timothy · 17. Titus · 18. Philemon · 19. Hebrews · 20. James · 21. 1 Peter · 22. 2 Peter · 23. 1 John · 24. 2 John · 25. 3 John · 26. Jude · 27. Revelation.

A book is finished before the next begins.

## 3. Per-book cycle

1. **Audit**: read the intro and every chapter file in full; log findings per chapter in `progress.json`.
2. **Research**: Greek text and variants, OT quotations in MT and LXX, Calvin, Henry, Gill, other accessible public-domain sources; register every source read.
3. **Revise**: chapter by chapter, following the methodology.
4. **Verify**: claims re-read against sources; all checks pass.
5. **Validate**: `npm run build`, `check-quotes`, `check-links`, plus `check-deep`, `check-voices`, `tools/nt/check-counts.mjs`, `tools/nt/check-confessions.mjs`.
6. **Record**: statuses and passage log updated; one commit per chapter or small batch.

## 4. What every revised chapter must have (definition of "Revision in progress" → "Exegesis verified")

- Every verse still covered; nothing accurate removed.
- Every OT quotation or clear allusion: original context, Hebrew (WLC) and LXX (Rahlfs) compared with the NT Greek, differences stated, use explained, redemptive-historical significance.
- Syntax where meaning turns on it (clauses, participles, conjunctions, article, genitives, pronoun reference).
- Aspect claims within what the grammar allows.
- Textual notes tied to editions (SBLGNT, NA28 via the SBLGNT apparatus, Robinson-Pierpont), and Van Dyke's reading identified.
- Controversies: options with arguments, preferred view and the reason.
- Reformed assessment with exact confession paragraphs, after the exegesis.
- History entries: verified, or marked «لم يُراجَع مباشرة», or removed if wrong.
- Further reading: accurate bibliography.

- Depth (added on the owner's direction, 11 Dec 2026: "much more deeper and much more informative and much more biblical and much more explanatory"): every unit explains what the text says, why it says it that way, how it connects to the rest of Scripture, and what it means for the reader. Gaps are filled with new explanation, cross-references and biblical-theological lines, always within the accuracy rules above: nothing speculative is stated as fact, and depth never means padding.

"References verified" means every confession reference, Scripture reference, word count and named source in the chapter was checked. "Arabic editorial review completed" means the Arabic was re-read for accuracy and style. "Technical validation completed" means all checks and the build passed on the final text. "Approved" is for the site owner.

## 5. Matthew specifics

The audit found Matthew among the weakest large books. Priorities, in order:

1. The fulfilment quotations, where Matthew's text form matters: 1:23 (Isa 7:14), 2:6 (Mic 5:1 [MT 5:1, EVV 5:2] with 2 Sam 5:2), 2:15 (Hos 11:1), 2:18 (Jer 31:15), 2:23, 3:3, 4:15–16, 8:17 (Isa 53:4), 12:18–21 (Isa 42:1–4), 13:14–15, 13:35 (Ps 78:2), 21:5 (Zech 9:9 with Isa 62:11), 21:42, 26:31, 27:9–10 (Zech 11:12–13 with Jeremiah).
2. Grammar where the reading depends on it: 1:16 (ἐξ ἧς), 1:25 (ἕως οὗ), 5:17 (πληρῶσαι), 5:32 and 19:9 (the exception clause), 11:12 (βιάζεται), 16:18–19 (periphrastic future perfects), 18:18, 24:34, 26:26–28, 28:19 (participles with the imperative μαθητεύσατε).
3. Textual notes: 6:13b (doxology), 17:21, 18:11, 23:14, 27:35b and others where Van Dyke follows the TR.
4. Source status of the 28 modern-scholar history entries.

## 6. Realistic pace

Matthew has 28 chapters and about 1.4 MB of existing deep study. Each chapter is read in full, researched and revised before the next. Progress is committed after each chapter or small batch, so no work is lost if a session ends.
