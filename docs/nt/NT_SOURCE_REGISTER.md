# NT Source Register

Every source used or named in the New Testament revision, with its **real** consultation status. Nothing here may be upgraded without actually reading the source.

## Status codes

| Code | Meaning |
|---|---|
| **A** | Primary text read directly in this project, machine-readable and pinned to a fixed version; every use can be re-checked by command. |
| **B** | Public-domain or freely available text read online for specific passages; each passage read is logged in §5. |
| **C** | Bibliographic identification only. Not read. Listed for further reading; no claim about its contents is made on the site on its authority. |
| **D** | Named in the existing studies (before this revision) with a summary of its position, but not consulted in this project. Each such summary is reviewed chapter by chapter (kept and marked «لم يُراجَع مباشرة», corrected, or removed). |

Bibliographic details for C-sources were written from standard knowledge of these works and have not been checked against a library catalogue in this project; page numbers are never given for them.

## 1. Texts, editions and tools (A)

| Source | Details | Version used | Used for |
|---|---|---|---|
| Van Dyke Arabic Bible | Smith–Van Dyck translation (1865), public domain | `data/bible/` | All displayed Scripture; «» quotations checked verbatim |
| SBLGNT | Michael W. Holmes, ed., *The Greek New Testament: SBL Edition* (Society of Biblical Literature / Logos Bible Software, 2010) | MorphGNT `sblgnt` commit aaed91e | Greek text of every NT study |
| MorphGNT | Parsing and lemmatisation of SBLGNT (morphgnt.org) | same | Parsing in `words[].p`; checked by `check-deep` |
| SBLGNT apparatus | Differences among WH, Tregelles, NA28, NIV and Robinson-Pierpont | LogosBible/SBLGNT commit 1c804c4 | Textual notes; the only source here for NA28 readings |
| WLC / OSHB | Westminster Leningrad Codex with Open Scriptures Hebrew Bible morphology | morphhb commit db6c5c9 | Hebrew of OT quotations |
| Rahlfs LXX | A. Rahlfs, *Septuaginta* (1935), as encoded by eliranwong/LXX-Rahlfs-1935 | commit 21f5a75 | LXX form of OT quotations |
| Dodson Greek lexicon | John Jeffrey Dodson, short glosses (public domain) | commit 74f7035 | Glosses only; never the basis of a doctrinal claim |
| Westminster Confession, Larger and Shorter Catechisms | 1647 text (archive.org edition, via Creeds.json) | Creeds.json commit 2ae21a4 | Exact paragraph references |
| Heidelberg Catechism (1563), Belgic Confession (1561), Canons of Dort (1619), Second Helvetic Confession (1566) | English texts, public domain, via Creeds.json | same | Exact references |

## 2. Commentators in the repository (A)

| Source | Details | Status |
|---|---|---|
| John Calvin | *Commentary on a Harmony of the Evangelists, Matthew, Mark, and Luke*, trans. William Pringle (Calvin Translation Society, 1845–1846); other NT commentaries in the same series. Public domain. `data/sources/calvin/` | A |
| Matthew Henry | *An Exposition of the Old and New Testament* (1708–1710; NT completed by others after 1714). Public domain. `data/sources/mhc/` | A |
| John Gill | *An Exposition of the New Testament* (1746–1748). Public domain. `data/sources/gill/` (fetched for Matthew in this revision) | A |
| David Guzik | *Enduring Word Bible Commentary*, Arabic edition, used with the publisher's stated permission (`data/sources/commentary.json`) | A (existing voices) |
| John MacArthur | Sermons listed in `data/sources/commentary.json` | A (existing voices) |

## 3. Reference works named in the brief (C unless stated)

| Work | Bibliographic details | Status |
|---|---|---|
| NA28 | *Novum Testamentum Graece*, 28th rev. ed. (Deutsche Bibelgesellschaft, 2012) | C (readings known only via the SBLGNT apparatus) |
| UBS5 | *The Greek New Testament*, 5th rev. ed. (Deutsche Bibelgesellschaft / United Bible Societies, 2014) | C |
| BDAG | W. Bauer, F. W. Danker, W. F. Arndt, F. W. Gingrich, *A Greek-English Lexicon of the New Testament and Other Early Christian Literature*, 3rd ed. (University of Chicago Press, 2000) | C |
| Louw-Nida | J. P. Louw and E. A. Nida, *Greek-English Lexicon of the New Testament Based on Semantic Domains*, 2nd ed. (United Bible Societies, 1989) | C |
| LSJ | H. G. Liddell, R. Scott, H. S. Jones, *A Greek-English Lexicon*, 9th ed. (Clarendon Press, 1940) | C (freely online; B when an entry is read and logged) |
| Wallace | Daniel B. Wallace, *Greek Grammar Beyond the Basics* (Zondervan, 1996) | C |
| BDF | F. Blass, A. Debrunner, R. W. Funk, *A Greek Grammar of the New Testament and Other Early Christian Literature* (University of Chicago Press, 1961) | C |
| Metzger | Bruce M. Metzger, *A Textual Commentary on the Greek New Testament*, 2nd ed. (Deutsche Bibelgesellschaft / UBS, 1994) | C (already listed in "further" in Matthew 1) |
| Beale & Carson | G. K. Beale and D. A. Carson, eds., *Commentary on the New Testament Use of the Old Testament* (Baker Academic, 2007); Matthew by Craig L. Blomberg | C |
| Beale, *Handbook* | G. K. Beale, *Handbook on the New Testament Use of the Old Testament* (Baker Academic, 2012) | C |
| Beale, *NT Biblical Theology* | G. K. Beale, *A New Testament Biblical Theology* (Baker Academic, 2011) | C |
| Hays | Richard B. Hays, *Echoes of Scripture in the Gospels* (Baylor University Press, 2016) | C |
| Carson, *Exegetical Fallacies* | D. A. Carson, *Exegetical Fallacies*, 2nd ed. (Baker, 1996) | C (principles applied, not quoted) |
| Schreiner | Thomas R. Schreiner, *New Testament Theology* (Baker Academic, 2008); *The King in His Beauty* (Baker Academic, 2013) | C |
| Vos | Geerhardus Vos, *Biblical Theology: Old and New Testaments* (Eerdmans, 1948); *The Pauline Eschatology* (Princeton, 1930) | C |
| Murray | John Murray, *Redemption Accomplished and Applied* (Eerdmans, 1955); *The Epistle to the Romans*, NICNT, 2 vols. (Eerdmans, 1959, 1965) | C |
| Bavinck | Herman Bavinck, *Reformed Dogmatics*, ed. John Bolt, trans. John Vriend, 4 vols. (Baker Academic, 2003–2008) | C |
| Turretin | Francis Turretin, *Institutes of Elenctic Theology*, trans. G. M. Giger, ed. J. T. Dennison Jr., 3 vols. (P&R, 1992–1997) | C |
| Hodge | Charles Hodge, *Systematic Theology*, 3 vols. (1871–1873) | C (public domain; B when read) |
| Berkhof | Louis Berkhof, *Systematic Theology* (Eerdmans, 1938; rev. 1941) | C |
| Calvin, *Institutes* | *Institutes of the Christian Religion* (1559), trans. Henry Beveridge (1845) | C (public domain; B when read) |
| Owen | John Owen, *An Exposition of the Epistle to the Hebrews* (1668–1684) | C (public domain) |
| Gaffin | Richard B. Gaffin Jr., *Resurrection and Redemption* (P&R, 1987; first published 1978 as *The Centrality of the Resurrection*) | C |
| Horton | Michael Horton, *The Christian Faith* (Zondervan, 2011) | C |
| Robertson | O. Palmer Robertson, *The Christ of the Covenants* (P&R, 1980) | C |
| Goldsworthy | Graeme Goldsworthy, *According to Plan* (1991) | C |
| Clowney | Edmund P. Clowney, *The Unfolding Mystery* (1988) | C |
| Packer | J. I. Packer, *Knowing God* (1973) | C |

### Matthew commentaries

| Work | Bibliographic details | Status |
|---|---|---|
| France | R. T. France, *The Gospel of Matthew*, NICNT (Eerdmans, 2007) | D (named in existing history entries) |
| Carson | D. A. Carson, "Matthew", in *The Expositor's Bible Commentary*, vol. 8 (Zondervan, 1984); revised in vol. 9 (2010) | D |
| Morris | Leon Morris, *The Gospel according to Matthew*, Pillar (Eerdmans, 1992) | C |
| Turner | David L. Turner, *Matthew*, BECNT (Baker Academic, 2008) | C |
| Hagner | Donald A. Hagner, *Matthew 1–13* and *Matthew 14–28*, WBC 33A–B (Word, 1993, 1995) | C |
| Davies & Allison | W. D. Davies and Dale C. Allison Jr., *The Gospel according to Saint Matthew*, ICC, 3 vols. (T&T Clark, 1988–1997) | C |
| Luz | Ulrich Luz, *Matthew*, Hermeneia, 3 vols. (Fortress, 2001–2007) | C |
| Blomberg | Craig L. Blomberg, *Matthew*, NAC (Broadman, 1992) | C |

## 4. Public-domain patristic and older sources (B when read; D when only named)

| Source | Edition | Status |
|---|---|---|
| John Chrysostom, *Homilies on Matthew* | NPNF series 1, vol. 10, ed. P. Schaff (1888) | B for Homily 3 (see §5); D for the rest |
| Augustine, *The Harmony of the Gospels* | NPNF series 1, vol. 6 (1888) | D until read |
| Jerome, *Against Helvidius* | NPNF series 2, vol. 6 (1893) | B (see §5, Matthew 1) |
| J. C. Ryle, *Expository Thoughts on the Gospels: Matthew* | 1856 | D until read |

## 5. Passage log (what was read for which chapter)

| Chapter | Sources read for the revision | Notes |
|---|---|---|
| Matthew 1 | SBLGNT/MorphGNT 1:1-25; SBLGNT apparatus 1:5-25; WLC/OSHB Isa 7:14, Ps 130:8, Ps 68:25 and every occurrence of עַלְמָה, 1 Chr 3:17-19; Rahlfs LXX Gen 2:4, 5:1, 24:43, Exod 2:8, Isa 7:14, 8:8, 8:10, Ps 129:8, 1 Chr 3:17-19; Calvin, Harmony, on 1:1, 1:22-23, 1:25 (repo text); Chrysostom, Homily 3 on Matthew (NPNF translation, newadvent.org, read through a fetch tool that returns excerpts); Jerome, Against Helvidius, §§5-8, 12, 13-17, 21 (same route); WCF 5.4, 7.5, 7.6, 8.2, 8.5; WLC 37; WSC 22; HC 35 | Carson (1984) and France (2007) entries kept and marked not consulted. The Jerome and Chrysostom pages were read through a summarising fetch tool, which quoted the sentences used; the section numbers come from that tool. |
| Matthew 2 | SBLGNT 2:1-23 and lemma counts (προσκυνέω, ἀναχωρέω, ἐμπαίζω, μάγος, παιδίον, γῆ Ἰσραήλ); WLC/OSHB Mic 5:2 (MT 5:1), Hos 11:1, Jer 31:15, Isa 11:1, Judg 13:5, Gen 49:26; Rahlfs LXX Mic 5:1, 2 Sam 5:2, 1 Chr 11:2, Hos 11:1, Jer 38:15, Exod 4:19, Num 24:17, Judg 13:5 (A and B texts), Isa 11:1, 60:6, Dan 2:2 (OG and Th); Calvin, Harmony, on 2:1-2, 6, 15, 17-18, 23 (repo text); Irenaeus, Against Heresies 3.9.2 (newadvent.org, through a fetch tool); Josephus, Antiquities 17.6.5, 17.8.1 (penelope.uchicago.edu, Whiston) and 17.13.2 (ccel.org, Whiston), through a fetch tool; WCF 3.1, 5.4, 7.5 | Augustine (Epiphany sermons), Kepler, France, Carson, Clowney, Maier kept and marked not consulted. Chapter-page voices of modern authors now carry a not-consulted note in their summary, because their work title is used as a library link and was left unchanged. |
| Matthew 3 | SBLGNT 3:1-17, 12:18; counts of βασιλεία τῶν οὐρανῶν (32) and βασιλεία τοῦ θεοῦ (4) and ἄφεσις; SBLGNT apparatus 3:2-16; WLC/OSHB Isa 40:3, 42:1; Rahlfs LXX Isa 40:3, 42:1, Gen 22:2, Ps 2:7; Calvin, Harmony, on 3:11, 3:13-17 (repo text); Calvin, Institutes 4.15.6-8, 18 (ccel.org, through a fetch tool); Ignatius, To the Smyrnaeans 1 (newadvent.org); Augustine, Sermon 52 (NPNF NT Sermon 2, newadvent.org); Josephus, Antiquities 18.116-119 (lexundria.com, Whiston), all through a fetch tool; WCF 2.3, 8.5, 11.1, 15.1-3, 28.1 | Carson, France, Taylor, Vos (chapter page) marked not consulted. Qumran's use of Isa 40:3 and the rabbinic saying on the sandal kept as general knowledge, marked as not checked. |
| Matthew 4 | SBLGNT 4:1-25; counts of ἐκπειράζω (4), σεληνιάζομαι (2), μαλακία (3), ἀμφίβληστρον (1), ἁγία πόλις, εὐαγγέλιον τῆς βασιλείας, ἐν ταῖς συναγωγαῖς αὐτῶν, γέγραπται in Matthew; SBLGNT apparatus 4:3-24, Mark 1:14, Matt 16:21, Luke 4:8; WLC/OSHB Deut 6:13, 6:16, 8:3, Ps 91:11-12, Isa 8:23-9:1; Rahlfs LXX Deut 6:13, 6:16, 8:3, 9:9, 10:20, 34:1, Ps 90:11-12, Isa 8:23-9:1, Exod 34:28, 1 Kgdms 7:3, 3 Kgdms 19:8, Jer 16:16, Mal 3:20, Job 1:6, Zech 3:1-2, 1 Chr 21:1; Calvin, Harmony, on 4:1-25 (repo text); Irenaeus, Against Heresies 5.21.2 and Aquinas, ST III q.41 a.1 (newadvent.org); Gregory the Great, Homily 16 on the Gospels §2 (English translation on historicalchristianfaith.github.io, translator not named); Josephus, Antiquities 15.380, 15.411-412, 20.219 (lexundria.com, Whiston); Mishnah Avot 1:6 (sefaria.org); Priene calendar inscription, OGIS 458 (English only, pages.uoregon.edu); Owen, Of Temptation, chapter 1 (ccel.org), all through a fetch tool; WCF 1.9, 8.2, 8.4, 8.5, 21.2; WLC 48; WSC 47; HC 94 | France, Carson, Moore marked not consulted; Beale (chapter page) marked not consulted. Codex Alexandrinus at LXX Deut 6:13 (προσκυνήσεις, μόνῳ) not checked; stated as reported by others and marked. Capernaum excavations, the 1986 Galilee boat and the Jewish character of first-century Galilee kept as general knowledge, marked as not checked. |
| Matthew 5 | SBLGNT 5:1-48; counts of τέλειος, μωραίνω, γέεννα, καταλύω, κοδράντης, ἀγγαρεύω (3), εἰρηνοποιός (1); SBLGNT apparatus 5:11-48 (WH/Treg/NA28/RP); Rahlfs LXX Exod 19:3, 20:13-17, 25:11, Isa 61:1-2, 66:1, Ps 23:4, 36:11, Deut 18:13, 24:1, Lev 19:2; Calvin, Harmony, on 5:1-48 (repo text); Chrysostom, Homily 15 on Matthew (newadvent.org); Augustine, Our Lord's Sermon on the Mount 1.3.10-1.4.11 (newadvent.org); Schleitheim Confession arts. 6-7 (English translation online); Mishnah Gittin 9:10 and Bava Kamma 8:6 (sefaria.org), all through a fetch tool; WCF 11.1, 13.1, 19.3-5, 22.2-3, 23.2, 24.5-6; WLC 99; HC 101, 105 | Luther 1532 sermons, Bonhoeffer, Lloyd-Jones marked not consulted; Carson, Ferguson, Stott, Watson (chapter page) marked not consulted; further reading marked. 1QS 1:9-10, the medieval source of the Hinnom rubbish-dump story, and the manuscripts behind εἰκῇ not checked and marked. The one-mile limit on Roman impressment kept only as a common claim with no ancient source found. Augustine as first to use the title "Sermon on the Mount" stated as commonly said. |
| Matthew 6 | SBLGNT 6:1-34; counts of ὑποκριτής (Mt 13, Lk 3, Mk 1), ὀλιγόπιστος, βατταλογέω, μεριμνάω, πατήρ in ch. 6, κρυπτός/κρυφαῖος, ἀφανίζω; SBLGNT apparatus 6:1-34; WLC/OSHB Prov 22:9, Deut 6:25; Rahlfs LXX Isa 26:20, 2 Kgdms (2Kgs) 4:33, Exod 16:4, Prov 22:9, 30:8, Deut 6:25, 15:9, 1 Chr 29:11, Ps 38:6, Sir 23:1, 4, Tob 12:8 (both Greek forms), Dan Th 6:11; Calvin, Harmony, on 6:1-34 (repo text); Didache 8, Tertullian On Prayer 1 and 6, Cyprian On the Lord's Prayer 8, Augustine Letter 130.12.22 (newadvent.org); Origen On Prayer, fourth petition (ccel.org); Jerome on Matt 6:11 as quoted in Aquinas, Catena Aurea (clerus.org); Mishnah Shekalim 6 (jewishvirtuallibrary.org, Soncino-style translation with note on horn-shaped chests), all through a fetch tool; WCF 5.1, 16.5-6, 21.3; WLC 194-195; WSC 99-100; HC 27-28, 119-128 | Luther, A Simple Way to Pray, and Calvin, Institutes 3.20 marked not consulted; Watson and Lloyd-Jones (chapter page) marked not consulted; further reading marked. Jerome's own commentary not read (quoted via the Catena). Papyrus receipts for ἀπέχω, the Aramaic word for debt/sin, the rarity of βατταλογέω outside Matthew and the omission of the doxology in Sinaiticus and Vaticanus stated as reported by others. Van Dyke's source for «علانية» at 6:18 not identified. |
| Matthew 7 | SBLGNT 7:1-29; counts of καρπός in 7:16-20 (7), ποιέω in ch. 7 (11), πατήρ + μου before 7:21, θεμελιόω; SBLGNT apparatus 7:4-29; Rahlfs LXX Ps 1:6, Ps 6:9, Ezek 22:27, Tob 4:15 (BA); Calvin, Harmony, on 7:1-29 (repo text); Chrysostom, Homily 23 on Matthew (newadvent.org); Didache 1:1, 9:5 (newadvent.org); Mishnah Sotah 1:7 and Babylonian Talmud Shabbat 31a (sefaria.org API, Koren-Steinsaltz English), all through a fetch tool; WCF 6.4, 11.2, 16.2, 16.7, 18.1, 18.3, 30.3; HC 86, 120 | Augustine, Sermon on the Mount book 2 on 7:1-6 not reached on the fetched page, marked not consulted; Edwards, Religious Affections and Lloyd-Jones marked not consulted; Ferguson, Stott, Augustine (chapter page) marked not consulted; further reading marked. Snake-like fish in the Sea of Galilee and versions of the golden rule outside Jewish sources not checked and marked. |
| Matthew 8 | SBLGNT 8:1-34; SBLGNT apparatus 8:1-34 (WH, Treg, NA28, RP); vocative διδάσκαλε in Matthew (6, none from disciples), σεισμός (4), ὀλιγόπιστος (4 + Luke 1), βρυγμός (6 + Luke 1), υἱὸς τοῦ ἀνθρώπου first at 8:20; WLC Hebrew Isa 53:4; Rahlfs LXX Isa 53:4, Exod 34:29, Ps 106:9, 106:20, 106:29, 88:10, Gen 50:5, Sir 22:12, Tob 4:3 (BA), Lev 11:7; Calvin, Harmony, on 8:3, 4, 8, 10, 17, 20, 22, 25, 26, 28, 29, 31 (repo text); Ryle reading notes (repo); Augustine, Sermon 62.1 (New Advent); Leo, Ep. 28.4 (New Advent); Josephus, Ant. 8.46-48 (Whiston via Lexundria); WCF 8.2, 14.3, 32.3; WSC 26; HC 1 | Not consulted, marked: France, Carson, Bornkamm; Augustine De consensu; Origen on Gergesa; Capernaum excavation reports |
| Matthew 9 | SBLGNT 9:1-38; SBLGNT apparatus 9:1-36 (WH, Treg, NA28, RP); counts of υἱὸς Δαυίδ (Matt 9, Mark 3, Luke 2), σπλαγχνίζομαι (Matt 5, Mark 3, Luke 3), κράσπεδον in Matthew (3), ἐμβριμάομαι (NT 5), ἀπαίρω (NT 3), σῴζω in 9:21-22 (3); WLC Hebrew Hos 6:6; Rahlfs LXX Hos 6:6, Num 15:38, Isa 53:8, Jer 38:31; Calvin, Harmony, on 9:2-38 (repo text); Mishnah Ketubot 4:4 (sefaria.org API); WCF 10.1, 21.5; WSC 33; HC 56 | Not consulted, marked: Jerome on Matthew, Augustine sermons, Bonhoeffer, France, Carson, Blomberg, Morris (chapter page); later rabbinic sources on wedding guests and Pharisaic table purity described as scholarly reconstruction; Western omission of 9:34 reported from commentators, full apparatus not checked |
| Matthew 10 | Calvin, Harmony (data/sources, 10:1-41); Ryle, Expository Thoughts (reading notes); Calvin, Institutes 1.16.2, 1.16.5 (CCEL); Chrysostom Hom. 33 on Matthew, Tertullian Scorpiace 9-11, Augustine Ep. 228, Didache 11 (newadvent); m. Berakhot 5:5, Makkot 3:10, Sotah 9:15, Oholot 2:3 (Sefaria API); Josephus Ant. 13.255, 17.295 (lexundria); Plutarch, Delays of Divine Vengeance 9 (Gutenberg) | France, Carson, Bonhoeffer, Schweitzer, Ferguson, Ryle Holiness: not consulted |
| Matthew 11 | Calvin, Harmony (data/sources, 11:2-30); Ryle, Expository Thoughts (reading notes); Augustine, Confessions 1.1.1; Chrysostom Hom. 36, Tertullian Adv. Marc. 4.18, Augustine Sermon 69 (newadvent, per docs/audit/matthew-11-15.md); m. Berakhot 2:2, Avot 3:5 (Sefaria); Josephus Ant. 18.116-119; LXX Exod 23:20, Isa 14:15, 29:18-19, 61:1, Jer 6:16, Sir 51:23-27 (Rahlfs text in repo) | France, Carson, Goodwin, Ortlund, Bunyan: not consulted |
| Matthew 12 | Calvin, Harmony (data/sources, 12:5-50); Calvin, Institutes 3.3.22; Ryle, Expository Thoughts (reading notes); Chrysostom Hom. 41, Augustine Sermon 71 (per docs/audit/matthew-11-15.md); m. Shabbat 7:2, m. Yoma 8:6, y. Shabbat 9:3 (Sefaria API); Josephus Ant. 8.46-49 (lexundria); Bunyan, Grace Abounding (Gutenberg, paras 103, 148-171); Catechism of the Catholic Church 1031 (vatican.va); LXX Isa 42:1-4, 13:21, 34:14, 49:24-25, Hos 6:6, Jonah 2:1, Exod 8:15, 2 Sam 2:26, Tobit 8:3 (Rahlfs text in repo) | France, Carson, Sibbes, Gregory Dialogues (cited only via CCC 1031): not consulted |
| Matthew 13 | Calvin, Harmony (13:12, 20-21, 31, 35, 44, 47, 51-52, 58); Ryle (gracegems m13); Origen Comm. Matt 10.5; Augustine Ep. 93.31-34; Varro De re rustica 1.44.1-2 (LacusCurtius); Digest 9.2.27.14 (Scott, droitromain); m. Niddah 5:2, m. Bava Metzia 2:3 (mishnah.org); LXX Isa 6:9-10, Ps 77:2, Ps 18:3, Gen 18:6, Ezek 17:23; Theodotion Dan 4:12, 4:21, 12:3 | Julicher, Jeremias, Blomberg, Snodgrass, France, Kistemaker, Ridderbos: not consulted |
| Matthew 14 | Calvin, Harmony (14:3, 6, 27, 28, 31, 33); Ryle (gracegems m14); Chrysostom Hom. 48, 50 (newadvent); Josephus Ant 18.116-119, 18.136-137, 18.240-255, War 3.516-521 (lexundria); Juvenal Sat. 3.14; LXX Job 9:8, Isa 43:10, Ps 76:20, Exod 33:22 | France, Carson, Paulus, Strauss, Henry, Spurgeon, Sproul: not consulted |
| Matthew 15 | Calvin, Harmony (15:1-3, 5, 7, 9, 10, 13, 14, 19-29, 32, 33); Ryle (gracegems m15); Chrysostom Hom. 52 (newadvent); Luther, Church Postil sermon on Matt 15:21-28 (Lenker tr., lectionarycentral); Josephus Ant 13.297, Ag. Ap. 1.167 (lexundria); m. Nedarim 9:1, m. Hagigah 2:5 (mishnah.org), m. Yadayim 1:1 (Sefaria); m. Avot 1:1 (Sefaria, Kenyon page); LXX Exod 20:12, 21:16, Isa 29:13, 35:5-6; MT Isa 29:13, Exod 21:17 | France, Carson: not consulted |
| Matthew 16 | Calvin, Harmony (16:1, 4, 5, 12-14, 16-20, 22-28); Ryle (gracegems m16); Chrysostom Hom. 54 (newadvent); Augustine, Sermon on Matt 14:24-33 (NPNF Serm. 26 / Ben. 76, newadvent); Augustine, Retractations 1.21 (English translation quoted secondhand from Giles, Documents Illustrating Papal Authority); Vatican I, Pastor Aeternus ch. 1 (EWTN); Josephus Ant 15.363-364, 18.28, 17.295, War 1.111 (lexundria); Psalms of Solomon 17:21-22, 32 (Rahlfs); LXX Deut 4:10, 9:10, Isa 22:22, 38:10, Ps 48:8-9, Ps 61:13, Prov 24:12, Sir 6:15, Sir 35:22, Wis 16:13, 2 Sam 20:20, 1 Chr 11:19; MT Deut 9:10, Isa 22:22, 38:10; WCF 8.4, 10.1, 16.5, 25.5, 25.6, 30.2; HC 31, 54, 83-85 | Cullmann, France, Carson: not consulted; Sproul voice not checked against the book; rabbinic texts for bind/loose not checked |
| Matthew 17 | Calvin, Harmony on Matt 17; Chrysostom, Hom. 56 on Matthew; Tertullian, Against Marcion 4.22; Cyril of Jerusalem, Cat. Lect. 12.16; Josephus, War 4.54-56, 7.218, Ant 18.312; Mishnah Shekalim 1:3 (Sefaria summary only); Ryle, Expository Thoughts on Matt 17; SBLGNT with apparatus; Rahlfs LXX; Van Dyke | France, Carson, Metzger, Palamas: not consulted; Edwards and Owen voices not checked against the works; ancient sources on Tyrian coinage for the tax and rabbinic use of 'moving mountains' not checked |
| Matthew 18 | Calvin, Harmony on Matt 18 and Institutes 4.12 (ccel); Chrysostom, Hom. 59-61 on Matthew; Jerome on 18:10 via Aquinas, Catena Aurea (secondhand); Ryle, Expository Thoughts on Matt 18; Josephus, Ant 17.318; Mishnah Avot 3:2 and Talmud Yoma 86b (Sefaria); SBLGNT with apparatus; Rahlfs LXX; Van Dyke | France, Bonhoeffer, Adams, Bucer: not consulted; Keller voice not checked against the book; ancient sources on child exposure not checked |
| Matthew 19 | Calvin, Harmony on Matt 19 (CTS via tools/sources); Ryle, Expository Thoughts m19 (gracegems); Mishnah Gittin 9:10 and b. Berakhot 55b (Sefaria); Josephus Ant 20.118 (lexundria); Clement, Quis dives 14-15; Eusebius HE 6.8; Athanasius, Life of Antony 2; Nicaea canon 1; Aquinas ST I-II q108 a4 (newadvent); WCF 16, 19, 24 (tools/nt/conf.mjs); SBLGNT, apparatus, LXX, MT | Josephus Ant 11.66 Greek (only an English translation seen), Stoic sources on palingenesia, Murray, Instone-Brewer, France, Erasmus, Chalmers |
| Matthew 20 | Calvin, Harmony on Matt 20 (tools/sources); Ryle, Expository Thoughts m20 (gracegems); Chrysostom, Homilies on Matthew 64-65 (newadvent); Paschal homily attributed to Chrysostom (oca.org); Gregory of Nyssa, Great Catechism 21-26 (newadvent); Josephus War 4.468-474 (lexundria); WCF, HC, BC, Dort (tools/nt/conf.mjs); SBLGNT, apparatus, LXX (incl. Theodotion Daniel), MT | Origen on the ransom, Jeremias, Leon Morris, Stott, Kistemaker, Snodgrass, France |
| Matthew 21 | Calvin, Harmony on Matt 21; Ryle, Expository Thoughts m21; Chrysostom, Homily 67; Mishnah Shekalim 1:3 and Keritot 1:7 (Sefaria); WCF 25; SBLGNT, LXX, MT, apparatus | Sanders, Wright, Sproul, France, Snodgrass, 1 Macc 13:51, tenant papyri |
| Matthew 22 | Calvin, Harmony on Matt 22 (repo text; 22:31-33 via CCEL calcom33.ii.vi, read through a fetch tool); Ryle, Expository Thoughts m22; Chrysostom, Homilies 69-71, Augustine Sermon 90 Ben. (newadvent); Josephus Ant. 13.297-298, 18.1-4, 16-17, 23 (lexundria); b. Makkot 23b, m. Avot 2:1 (Sefaria); WCF 8.2, 10.1, 10.4, 19.2, 20.2, 23.4, 32.2; WSC 42; HC 4, 5, 50, 57; BC 36; SBLGNT, apparatus; Rahlfs LXX Deut 6:5, 25:5, Gen 38:8, 34:9, 1 Sam 18:22, Exod 3:6, Ps 2:2, 8:7, 109:1, Zeph 1:8, Tob 3:8; WLC/OSHB Exod 3:6, Deut 6:5, Ps 110:1 | Tertullian Adv. Marc. 4.38 and Luther, On Temporal Authority (marked not checked); Kuyper, Edwards (marked); France, Wright, Snodgrass (marked) |
| Matthew 23 | Calvin, Harmony on Matt 23 (repo text); Ryle, Expository Thoughts m23 (gracegems); Chrysostom, Hom. on Matthew 72-74 (newadvent); Jerome on 23:35 via Aquinas, Catena Aurea (ccel); Mishnah Shekalim 1:1, Ma'aser Sheni 5:1 (Sefaria); Josephus Ant 16.180-182, 17.42, War 4.335-343 (lexundria); SBLGNT, edition apparatus, LXX/MT; WCF 3.8, 16.7, 20.2, 22.1-2, 25.6; HC 91, 102; BC 31-32; Dort III/IV 8-9 | Sanders, McKnight, France, Carson, Baxter (marked as not consulted) |
