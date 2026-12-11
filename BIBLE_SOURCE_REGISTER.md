# BIBLE_SOURCE_REGISTER.md: Sources and their verification status

Every source the studies rely on, or that the mandate asks the project to use, with its verification status. Built in the baseline audit of 11 December 2026 (`v14@775a2a63`).

## Status codes (mandate section 5)

| Code | Meaning | May be used for |
|---|---|---|
| **DC** | Directly consulted: the text itself was read (held in the repository, or read at a recorded URL on a recorded date) | Quotation, paraphrase, specific attribution |
| **VE** | Verified excerpt or accessible preview: only part of the work was read, and that part is recorded | Claims about the recorded part only |
| **SD** | Known only through secondary discussion | Attribution as "according to X, Y argues", naming X |
| **BR** | Bibliographic reference only: not read in this project | Bibliographies and reading lists; never as support for a specific claim |

Rules: no page number appears anywhere unless the edition and page are recorded in this register as checked. An entry moves up a status only when the work is actually read; record who read it, what was read, where and when. Bibliographic details below are given only as far as they are certain; anything marked "details to confirm" must be confirmed before it is printed on the site.

In this baseline audit, no external work was read. "DC" below means the project already holds or logged the text; the audit checked that the text is present and, where a check exists, that the site's quotations match it.

## 1. Scripture texts and language data

| Source | What the project holds or uses | Status | Notes |
|---|---|---|---|
| Van Dyke Arabic Bible (1865, public domain), fully pointed | `data/bible/*.json`, 31,104 verses | DC | Intact; 3 whitespace corrections since import (audit section 4). Origin of the imported file not recorded in the repository |
| SBLGNT with MorphGNT morphology | Cloned by `tools/deep/setup.sh` into `.gk/` (not committed) | DC when installed | Not installed in the audit environment; `check-deep` checked 0 words |
| OSHB / Westminster Leningrad Codex (OpenScriptures morphhb) | Same | DC when installed | Same |
| OpenScriptures Hebrew lexicon (Strong-based) | Same | DC when installed | A basic lexicon, not a substitute for HALOT or BDB |
| Dodson Greek lexicon | Same | DC when installed | Same caution |
| STEPBible TIPNR proper names (CC BY 4.0) | `tools/names/fetch.mjs`, pinned commit, not committed | DC | For the people atlas only |
| Septuagint | No text held | BR | Cited in studies from the commentators; to be read directly before any new LXX claim |
| NIV (comparison translation) | Not held | BR | Mandate allows it as a comparison |
| BHS, BHQ | Not held | BR | Copyrighted critical editions |
| NA28, UBS5 | Not held | BR | Copyrighted critical editions |

## 2. Commentators held in the repository

Fetched by `node tools/sources/fetch.mjs <slug>` from two pinned sources: SOTW Historical Commentaries (`historical-commentary-resources`, commit `d382a1e0`) and `lyteword/mhenry-complete` (commit `fff64e68`). Read only through `tools/sources/show.mjs`.

| Commentator | Files held | Books | Status | Check result (11 Dec 2026) |
|---|---|---|---|---|
| John Calvin, commentaries (English translation as held by SOTW; edition details to confirm) | 666 | 45 | DC | `check-basis`: 0 mismatches in every book with voices |
| Matthew Henry, Exposition of the Old and New Testaments | 811 | 54 | DC | Same |
| John Gill, Exposition of the Old and New Testaments | 551 | 27 | DC | Same |
| C. F. Keil and F. Delitzsch, Biblical Commentary on the Old Testament (Lutheran; not marked Reformed) | 551 | 27 | DC | Same |

## 3. Modern commentators read online (records in `data/sources/commentary.json`, `modern.json` and reading notes)

The project records the URL and reading date of each page and keeps only its own outline notes, not the author's text, so `check-basis` cannot verify these paraphrases.

| Commentator | Notes held | Status | Theological note |
|---|---|---|---|
| David Guzik, Enduring Word (Arabic pages) | 189 notes, 16 books | DC per project records, not re-verified | Calvary Chapel background; not Reformed |
| John MacArthur, sermons (gty.org) | 189 notes, 16 books | DC per project records, not re-verified; some titles marked "unconfirmed" in `COMMENTARY-PROGRESS.md` | Reformed soteriology, dispensational premillennial eschatology |
| Charles Hodge | 19 files, 4 books | DC per project records | Reformed |
| J. C. Ryle | 30 files, 2 books | DC per project records | Reformed Anglican |
| John Piper | 7 files, 2 books | DC per project records | Reformed Baptist |
| R. C. Sproul | 6 files, 1 book | DC per project records | Reformed |
| John Owen | 1 file, 1 book | DC per project records | Reformed |

`CLAUDE.md` records that Monergism.com may not be used, and that Guzik and MacArthur are not required for the new OT books (owner decision, 27 Nov 2026).

## 4. Confessions and catechisms

| Document | Project use | Status | Notes |
|---|---|---|---|
| Westminster Confession of Faith | Simplified Arabic paraphrase of all 33 chapters in `content/topics/wcf*.mjs`; cited by chapter and paragraph throughout (chapter 23 follows the American revision) | BR in this audit | Paraphrase not checked against an official text in this audit; to be checked before citations are counted as verified |
| Westminster Larger and Shorter Catechisms | Occasional citations | BR | Same |
| Heidelberg Catechism, Belgic Confession, Canons of Dort | Occasional citations (about 85 in all) | BR | Same |
| Second Helvetic, French (Gallican), Scots Confessions; Savoy Declaration; 1689 London Baptist Confession | Rarely or never cited | BR | Mandate asks for them as comparison |

## 5. Reference works named in the mandate (none held; all BR)

Hebrew and Aramaic: Brown, Driver and Briggs, Hebrew and English Lexicon (public domain; a scan could be read directly later); Koehler and Baumgartner, HALOT; Clines (ed.), Dictionary of Classical Hebrew; Waltke and O'Connor, An Introduction to Biblical Hebrew Syntax; Joüon and Muraoka, A Grammar of Biblical Hebrew; Gesenius' Hebrew Grammar (Kautzsch and Cowley; public domain).

Greek: Bauer, Danker, Arndt and Gingrich (BDAG); Louw and Nida; Liddell, Scott and Jones (LSJ); Blass, Debrunner and Funk (BDF); D. B. Wallace, Greek Grammar Beyond the Basics; A. T. Robertson, A Grammar of the Greek New Testament in the Light of Historical Research (public domain).

Commentary series (relevant volumes to be identified per book; details to confirm): NICOT; NICNT; Pillar New Testament Commentary; Baker Exegetical Commentary on the New Testament; Word Biblical Commentary; Anchor Yale Bible; International Critical Commentary; Tyndale Old and New Testament Commentaries; Reformed Expository Commentary; New Studies in Biblical Theology; Two Horizons; Apollos Old Testament Commentary.

## 6. Theologians named in the mandate

Present in the site today means the name occurs in study content; it does not mean the work was read.

| Theologian | Present in the site today | Status | Public-domain works the project could read directly |
|---|---|---|---|
| John Calvin | Throughout (commentaries held) | DC (commentaries); BR (Institutes) | Institutes (19th-century translations) |
| Francis Turretin | 4 mentions | BR | Latin original only in the public domain |
| Herman Bavinck | 22 mentions | BR | Dutch original |
| Geerhardus Vos | A few dozen mentions | BR | Some early writings |
| John Owen | 131 mentions; 1 source file | DC (that file); otherwise BR | Works (Goold edition) |
| Charles Hodge | 262 mentions; 19 source files | DC (those files); otherwise BR | Systematic Theology, commentaries |
| B. B. Warfield | 35 mentions | BR | Many essays |
| Herman Witsius | 3 mentions | BR | The Economy of the Covenants (18th-century translation) |
| Patrick Fairbairn | 9 mentions | BR | The Typology of Scripture |
| Louis Berkhof, John Murray, J. I. Packer, Cornelius Van Til, Sinclair Ferguson, R. C. Sproul, Michael Horton, Richard Gaffin, Meredith Kline, O. Palmer Robertson, Joel Beeke, Paul Smalley, Kevin DeYoung, Michael Reeves, Robert Letham | Rare or absent (Kline 13 mentions; the name Robertson 9) | BR | Copyrighted; usable only if owner decision D2 allows web-verified sources |
| Edmund Clowney, Graeme Goldsworthy, G. K. Beale, Thomas Schreiner, Stephen Wellum, Peter Gentry | Rare or absent | BR | Same |

## 7. Ancient and other primary sources already cited

The audit procedure in `docs/AUDIT.md` requires each attribution to an ancient author, council, inscription or Jewish source to be checked against the original or its published translation and recorded with its exact location. Those checks are recorded per book in `docs/audit/<slug>.md` (only Matthew 11 to 15 and 21 to 24 so far). Until a book's audit records them, treat such attributions as **SD** and verify them during that book's audit.
