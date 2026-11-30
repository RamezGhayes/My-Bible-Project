# «لمجد الله | Sola» Design & Brand Manual

**Version:** 1.0 · 30 Nov 2026
**Applies to:** every page produced by `src/build.mjs` (≈4,000 static files)
**Reference sources:** `matthew-1-deep-study.html` (target prototype, the visual authority) and `sola.html` (legacy v8 single-page build, the data authority)
**Status words used below:** **MUST** (a build check or reviewer blocks it), **SHOULD** (default; deviate only with a written reason), **MAY** (optional).

---

## Contents

0. [How to read this manual: decisions that override both reference files](#0-overrides)
1. [Brand identity & editorial voice](#1-brand)
2. [Design tokens (CSS custom properties)](#2-tokens)
3. [Arabic & multilingual typography](#3-type)
4. [Global layout, navigation & responsive grid](#4-layout)
5. [Component library (HTML + CSS contracts)](#5-components)
6. [Page-by-page blueprints](#6-pages)
7. [Accessibility, performance & RTL QA checklist](#7-qa)
8. [Migration plan for `src/build.mjs` & unified CSS](#8-migration)
- [Appendix A: prototype defects found during this audit](#appendix-a)
- [Appendix B: legacy → canonical class map](#appendix-b)

---

<a id="0-overrides"></a>
## 0. Decisions that override both reference files

The prototype sets the look. The legacy file shows the real data. Where they disagree, or where either breaks a project rule, this table settles it.

| # | Topic | Prototype | Legacy v8 | **Canonical decision** |
|---|---|---|---|---|
| 1 | Gold used as **text** | `#9A7632` (3.92:1 on paper, fails AA) | `#9E732E` (3.97:1, fails) | Split into `--gold` (decorative: borders, markers, icons) and `--gold-ink` `#7E5F22` (text: 5.54:1 on paper) |
| 2 | Muted text on `--surface-2` | `#6E717A` (4.41:1, fails) | `#757065` | `--muted` `#63666F` in paper (5.18:1 on surface-2) |
| 3 | Epistemic colours | agreed = green, likely = amber, debated = blue | agreed = sage, likely = navy, debated = amber | **Prototype mapping wins.** The legacy swap of amber/blue MUST be removed everywhere |
| 4 | Reformed tag | crimson `.rtag` | gold `.badge-reformed` | Crimson (`.s-tag--reformed`); gold is reserved for "key verse" |
| 5 | Theme scope | whole page `html[data-theme]` | reader box only `[data-rtheme]` | Whole page. One attribute on `<html>` |
| 6 | Long dash (—) | used in titles and headings | used | **Banned in all content and UI** (project rule 8). Use `·` in titles, `،` or `:` in sentences, `–` only inside reference ranges |
| 7 | Commentator wording in «» | apply card quotes Matthew Henry in «» | n/a | «» is reserved for verified Van Dyck text. Commentators are paraphrased and attributed, never in «» |
| 8 | Years in Western digits `(1816–1900)` | yes | yes | Arabic-Indic everywhere: `(١٨١٦–١٩٠٠)` |
| 9 | Colloquial UI labels ("الشغل"، "الموبايل والسوشيال") | yes | yes | Warm simplified MSA: "العمل والقرارات"، "الهاتف ووسائل التواصل" |
| 10 | Notes button on mobile | header **and** bottom bar | bottom bar + drawer | Header icon only on mobile; bottom bar holds the 5 destinations. See §4.3 |
| 11 | Same pencil icon for "Apply" and "Notes" | yes | n/a | Distinct icons (§4.4) |
| 12 | Tailwind via CDN | no | yes (`cdn.tailwindcss.com`) | Removed. Plain CSS with cascade layers (§8) |
| 13 | Font sizes 10–11.5 px | `.badge-ds` 10.5 px, `.rtag` 11 px | `text-[10px]` | Minimum **12 px** for any Arabic text |
| 14 | localStorage keys | `sola.note.Matt.1` | `sola_v8_mode`, `sola_v8_note_matt1` | `sola:v1:*` namespace with one-time migration (§5.16) |
| 15 | Missing entity pages (the Levi problem in Malachi 2) | n/a | person removed to pass build | Person chips render as plain text when no page exists; the build never deletes content to pass (§5.14) |

---

<a id="1-brand"></a>
## 1. Brand identity & editorial voice

### 1.1 Essence

| | |
|---|---|
| **Name** | لمجد الله · Sola (from *Soli Deo Gloria*) |
| **Promise** | ادرس الكتاب المقدس بوضوح وبساطة وعمق |
| **Mission** | Help Arabic readers read Scripture itself, understand it through the Reformed tradition, see Christ in every book, and live it this week |
| **Method** | اقرأ ← لاحظ ← افهم ← طبّق (read, observe, understand, apply) |
| **Depth target** | "Not an academic theology course, and never shallow" |
| **Personality** | Archival, reverent, warm, exact. A well-made study Bible, not an app |
| **Never** | Emoji, gamification (points, streak flames, trophies), stock photos, any depiction of Christ, hype words ("مذهل"، "ثوري"), SaaS dashboard tropes |

### 1.2 Colour personality

| Role | Name | Hex | Use |
|---|---|---|---|
| Ground | Warm Archival Paper | `#FAF7F2` | Page background (paper theme) |
| Brand | Liturgical Crimson | `#8C2F1E` | Links, active states, verse numbers, primary buttons, Reformed tag |
| Accent | Antique Gold | `#9A7632` (decor) / `#7E5F22` (text) | Key verse markers, dividers, glossary underline |
| Band | Deep Charcoal | `#17191E → #222631` | Hero bands, OG cards, logo tile |
| Support | Covenant Navy | `#1F2A44` | Gospels genre, secondary headings in infographics |

Rule of proportion on any screen: **≈80 % ground/surface, ≈12 % ink, ≤6 % crimson, ≤2 % gold.** If crimson covers a whole card, the design is wrong.

### 1.3 Logo mark & lockups

**Mark:** an open book drawn in a single 1.85-stroke line, spine down the middle, on a rounded charcoal tile.

```html
<svg class="s-mark" viewBox="0 0 24 24" aria-hidden="true">
  <path d="M12 5c-3.5-2.2-7.5-2.8-10-2v16c2.5-.8 6.5-.2 10 2 3.5-2.2 7.5-2.8 10-2V3c-2.5-.8-6.5-.2-10 2z"/>
  <path d="M12 5v16"/>
</svg>
```

| Spec | Value |
|---|---|
| Tile | 36 × 36 px, radius 10 px, fill `--band-1` `#17191E`, stroke `#D7C49A` (light-gold) |
| Glyph | 19 px inside the 36 px tile (≈53 %) |
| Night/contrast themes | Tile fill `--surface-2`, 1 px border `--line-strong` |
| Clear space | 0.5 × tile height on all sides (18 px at 36 px) |
| Minimum size | 20 px tile on screen, 8 mm in print |

**Lockups**

| Lockup | Composition | Where |
|---|---|---|
| **Primary (horizontal)** | Tile · 10 px · «لمجد الله» (Readex Pro 700, 18 px) · `·` · «Sola» (Readex Pro 700, Latin) | Desktop header |
| **With descriptor** | Primary + 1 px `--line` divider + «دراسة الكتاب المقدس من منظور مُصلَح» (Plex 500, 12 px, `--muted`) | Header ≥ 640 px |
| **Compact** | Tile only | Mobile header < 400 px, favicon, PWA |
| **Stacked** | Tile above, «لمجد الله» then «Sola» centred | OG card, print handout footer, splash |

Rules: never stretch, recolour the tile crimson, add shadows, put the mark on a photo, or set «Sola» before «لمجد الله» (Arabic always reads first, i.e. at the inline-start/right). In running text the name is written **لمجد الله | Sola**; in the header lockup the separator is a middle dot `·`.

### 1.4 Favicon, PWA & social card

| Asset | Size | Spec |
|---|---|---|
| `favicon.svg` | vector | Tile + glyph; `@media (prefers-color-scheme: dark)` inside the SVG switches tile to `#20242D` |
| `favicon-32.png` | 32 × 32 | Glyph stroke thickened to 2.4 for legibility |
| `apple-touch-icon.png` | 180 × 180 | Full-bleed `#17191E`, glyph 60 % |
| `icon-192.png`, `icon-512.png` | 192 / 512 | Rounded tile on transparent |
| `icon-maskable-512.png` | 512 | Full-bleed `#17191E`, glyph inside the central 60 % (safe zone) |
| `manifest.webmanifest` | | `"dir":"rtl"`, `"lang":"ar"`, `"name":"لمجد الله | Sola"`, `"short_name":"Sola"`, `"background_color":"#FAF7F2"`, `"theme_color":"#17191E"`, `"display":"standalone"` |

```html
<meta name="theme-color" content="#FAF7F2" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111318" media="(prefers-color-scheme: dark)">
```
The theme switcher MUST also update `meta[name=theme-color]` to the active theme's `--bg`.

**OpenGraph card, 1200 × 630**

```
┌──────────────────────────────────────────────────────────── 1200 ─┐
│  64px safe margin on all sides                                     │
│                                     إنجيل متى · الأصحاح ١  ← eyebrow│  Readex 600, 28px, #D7C49A
│                                        نسب يسوع وميلاده   ← title  │  Readex 700, 64px, #FAF7F2, max 2 lines
│                                                                    │
│      «فَسَتَلِدُ ٱبْنًا وَتَدْعُو ٱسْمَهُ يَسُوعَ...»   ← key verse │  Naskh 400, 34px/1.9, #FFFFFF, max 2 lines
│                                              متى ١: ٢١             │  Plex 500, 22px, #C7C2B8
│                                                                    │
│ [mark] لمجد الله · Sola                       الدراسة المعمّقة [tag]│  lockup at inline-end (left)
├────────────────────────────────────────────────────────────────────┤
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 6px bottom rule: genre colour of the book ▓▓▓▓▓▓▓▓▓▓▓│
└────────────────────────────────────────────────────────────────────┘
Background: linear-gradient(135deg, #17191E 0%, #222631 100%); one 520px ring
(1px rgba(215,196,154,.14)) clipped at the top-left corner.
```
Text aligns to the right (RTL start). Verses longer than two lines are cut at a word boundary and closed with `...»`. Generate with a headless browser screenshot of `templates/og.html` during `npm run og`, cached by a content hash so unchanged pages are not re-rendered.

### 1.5 Editorial & copywriting rules

**Language register.** Warm, simplified Modern Standard Arabic (فصحى مبسّطة دافئة) in every UI string, lesson, and note. Address the reader in the singular «أنت». Imperatives are gentle invitations: «تأمّل»، «صلِّ»، «اقرأ». Spoken-transcript filler is banned. The build MUST reject these tokens in content files: `يعني`، `بص`، `طيب`، `خلّينا`، `كده`، `دلوقتي`، `أوكي`، `يا جماعة`، `زي ما قلت`.

**Numerals.** Arabic-Indic digits `٠١٢٣٤٥٦٧٨٩` everywhere: verse references, counts, years, lesson numbers, durations. Western digits appear only inside Latin-script citations (`Matthew 1:1-17`) and code. The build converts with:
```js
export const toAr = (s) => String(s).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
```

**Reference format.**

| Case | Format | Example |
|---|---|---|
| Single verse, full name | `{book} {ch}: {v}` | متى ١: ٢١ |
| Short form (inside notes) | standard Van Dyck abbreviation | مت ١: ٢١ |
| Verse range | en dash, no spaces | مت ١: ١٨–٢٥ |
| Cross-chapter range | en dash **with** spaces | مت ١: ١ – ٤: ١٦ |
| List of refs | Arabic semicolon | إش ٧: ١٤؛ مت ١: ٢٣ |
| Verses in the same chapter | Arabic comma | مت ١: ١، ٣–٦ |

**Quotation marks.**

- `«...»` balanced guillemets ONLY around exact Van Dyck text that passes `check-quotes`.
- Commentators: paraphrased in our own words and attributed by name and work. Copyrighted voices (Guzik, MacArthur, Sproul, Piper): max 3 sentences plus a source link. Public-domain voices (Calvin, Matthew Henry, Gill, Keil & Delitzsch, Ryle, Hodge, Owen): 6–10 sentences, with a link only when public-domain status is verified.
- English work titles in `<cite lang="en" dir="ltr">`, no quotation marks.
- Never nest «» inside «». A quotation inside a verse uses the Van Dyck text as printed.

**Punctuation.** Arabic comma `،`, semicolon `؛`, question mark `؟`. Separator in titles and metadata: ` · ` (middle dot with spaces). The long dash `—` is banned. Ellipsis is three dots `...`.

**Theological transparency.** Every interpretive claim either sits under an epistemic tag (§5.4) or is plainly part of Scripture. Where a commentator departs from the Reformed reading on the doctrines of grace, sacraments, or gifts, his view is shown faithfully and followed by a neutral bracketed note `(القراءة المُصلَحة: ... · إقرار وستمنستر ١١: ١)`. Dispensational (Brethren) views appear where they belong, presented fairly, closed by the fixed line «ما نتفق عليه».

**Christ-centred.** Every chapter page and lesson has at least one explicit link to Christ (the "المسيح والعهد القديم" tab or a Christ section).

**Microcopy lexicon (use exactly these strings).**

| Concept | String |
|---|---|
| Quiet time mode | وضع الخلوة اليومية (short: الخلوة اليومية) |
| Deep study mode | وضع الدراسة المعمّقة (short: الدراسة المعمّقة) |
| Key verse | الآية المفتاحية |
| Pivotal verse (in grid) | آية محورية |
| Commentators box | ماذا قال المفسرون؟ |
| Live the text | عِش النص |
| Weekly step | خطوة الأسبوع |
| Commit | ألتزم بها هذا الأسبوع / ✓ مُضاف لالتزامي هذا الأسبوع |
| Notes drawer | ملاحظاتي وتقدّمي |
| Saved state | ✓ محفوظ تلقائياً على جهازك |
| Continue | كمّل من حيث توقفت → **تابع من حيث توقفت** (MSA) |
| Previous / next chapter | الأصحاح السابق → / الأصحاح التالي ← |
| Coming soon | قريباً |
| Copy verse / copied | نسخ الآية / تم نسخ الآية |

### 1.6 Imagery & iconography

- **No portraits of Christ, ever.** No icons of the Trinity. People cards use monogram medallions (first letter in Readex 700 inside a 48 px circle tinted with the person's era colour) until the open decision on character images is made.
- Maps: flat cartographic palette (land `#EFE8DA`, water `#DCE4EA`, borders `--line-strong`, routes crimson 2 px, labels Plex 500).
- Diagrams: SVG line work in `--ink-2`, accents in crimson and gold only.
- Icons: 24 × 24, stroke 1.85, round caps and joins, `fill:none` (§4.4).

---

<a id="2-tokens"></a>
## 2. Design tokens

All tokens live in `src/styles/00-tokens.css` inside `@layer tokens`. Components read tokens only; they never hard-code hex values (exception: the hero band, which is theme-invariant and uses `--band-*`).

### 2.1 Theme tokens (all four themes, complete)

```css
@layer tokens {
:root,
[data-theme="paper"] {
  color-scheme: light;
  /* Ground & surfaces */
  --bg:            #FAF7F2;
  --bg-subtle:     #F2ECE1;
  --surface:       #FFFFFF;
  --surface-2:     #F7F3EB;
  /* Ink */
  --ink:           #17191E;  /* 16.5:1 on bg */
  --ink-2:         #3E424B;  /*  9.4:1 on bg */
  --muted:         #63666F;  /*  5.2:1 on surface-2 (was #6E717A, failed) */
  /* Lines */
  --line:          #E5DEC9;
  --line-strong:   #D2C7AE;
  /* Brand */
  --brand:         #8C2F1E;  /*  7.7:1 on bg */
  --brand-hover:   #74261A;
  --brand-soft:    #F9EFEA;
  --on-brand:      #FFFFFF;  /*  8.3:1 */
  --gold:          #9A7632;  /* decorative only: borders, markers, icons (3.9:1) */
  --gold-ink:      #7E5F22;  /* gold-coloured TEXT (5.5:1 on bg, 5.2:1 on gold-soft) */
  --gold-soft:     #F6EFE0;
  --navy:          #1F2A44;
  /* Epistemic status */
  --agreed-bg:  #EBF5EE; --agreed-fg:  #215E3B;   /* 6.9:1 */
  --likely-bg:  #FBF3E0; --likely-fg:  #855B12;   /* 5.4:1 */
  --debated-bg: #EEF1F8; --debated-fg: #2D4373;   /* 8.6:1 */
  /* Focus */
  --focus:         #8C2F1E;
  /* Elevation */
  --shadow-sm: 0 1px 3px rgba(23,25,30,.05);
  --shadow-md: 0 8px 24px rgba(23,25,30,.08);
  --shadow-lg: 0 14px 38px rgba(22,25,34,.14), 0 2px 8px rgba(22,25,34,.06);
  --scrim:     rgba(15,17,22,.50);
}

[data-theme="light"] {
  color-scheme: light;
  --bg:#F8F9FB; --bg-subtle:#EEF1F5; --surface:#FFFFFF; --surface-2:#F3F5F8;
  --ink:#11141A; --ink-2:#373D48; --muted:#646B78;            /* 4.9:1 on surface-2 */
  --line:#E2E6EE; --line-strong:#CBD2DF;
  /* brand, gold, epistemic: inherit paper values */
}

[data-theme="night"] {
  color-scheme: dark;
  --bg:#111318; --bg-subtle:#1A1D24; --surface:#181B22; --surface-2:#20242D;
  --ink:#ECE9E2; --ink-2:#C2BEB4; --muted:#8E8B82;            /* 4.6:1 on surface-2 */
  --line:#2A2F3A; --line-strong:#3A404E;
  --brand:#E06D58; --brand-hover:#EA8573; --brand-soft:rgba(224,109,88,.14); --on-brand:#111318;
  --gold:#D7C49A; --gold-ink:#D7C49A; --gold-soft:rgba(215,196,154,.12);
  --navy:#283655;
  --agreed-bg:rgba(46,160,93,.15);  --agreed-fg:#7CE0A3;
  --likely-bg:rgba(215,168,70,.16); --likely-fg:#F0C975;
  --debated-bg:rgba(98,137,224,.16); --debated-fg:#9AB7F5;
  --focus:#F0C975;
  --shadow-sm:0 1px 3px rgba(0,0,0,.30);
  --shadow-md:0 10px 30px rgba(0,0,0,.45);
  --shadow-lg:0 18px 44px rgba(0,0,0,.55);
  --scrim:rgba(0,0,0,.62);
}

[data-theme="contrast"] {
  color-scheme: dark;
  --bg:#000000; --bg-subtle:#121212; --surface:#0A0A0A; --surface-2:#161616;
  --ink:#FFFFFF; --ink-2:#EFEFEF; --muted:#CCCCCC;            /* 11.3:1 minimum */
  --line:#444444; --line-strong:#777777;
  --brand:#FF8A75; --brand-hover:#FFA594; --brand-soft:#2A120E; --on-brand:#000000;
  --gold:#FFD97D; --gold-ink:#FFD97D; --gold-soft:#29210A;
  --navy:#9DB4FF;
  --agreed-bg:#0A2A16;  --agreed-fg:#8CF5B4;   /* 11.7:1 */
  --likely-bg:#2A220A;  --likely-fg:#FFD97D;   /* 11.6:1 */
  --debated-bg:#0F1A33; --debated-fg:#B5CCFF;  /* 10.7:1 */
  --focus:#FFD97D;
  --shadow-sm:none; --shadow-md:0 0 0 1px #777; --shadow-lg:0 0 0 2px #FFF;
  --scrim:rgba(0,0,0,.80);
}
}
```

### 2.2 Theme-invariant band tokens (hero, OG, overview part headers)

```css
:root {
  --band-1: #17191E;
  --band-2: #222631;
  --band-ink: #FAF7F2;           /* 15.8:1 */
  --band-muted: #C7C2B8;         /*  8.5:1 on band-2 */
  --band-gold: #D7C49A;          /* 10.3:1 on band-1 */
  --band-rule: #B39459;          /* 3 px bottom border, decorative */
  --band-line: rgba(215,196,154,.25);
}
[data-theme="contrast"] { --band-1:#000; --band-2:#000; --band-rule:#FFD97D; --band-line:#777; }
```

### 2.3 Biblical genre tokens

Ten genres, each with a day value (≥ 4.9:1 against white text and the paper ground) and a night value (≥ 6.6:1 against `#111318`). Spines, section bars, part strips and the book hero rule use these.

| Token | Genre (Arabic label) | Books | Day | Night |
|---|---|---|---|---|
| `--g-torah` | التوراة | تكوين – تثنية | `#8C2F1E` | `#E0806C` |
| `--g-history` | الأسفار التاريخية | يشوع – أستير | `#9A5A24` | `#E09A5C` |
| `--g-poetry` | الشعر والحكمة | أيوب – نشيد الأنشاد | `#86672A` | `#D9B46A` |
| `--g-major` | الأنبياء الكبار | إشعياء – دانيال | `#4E5D32` | `#A9BC7E` |
| `--g-minor` | الأنبياء الصغار | هوشع – ملاخي | `#2F6153` | `#7CC3AE` |
| `--g-gospels` | الأناجيل | متى – يوحنا | `#1F2A44` | `#8FA6D6` |
| `--g-acts` | التاريخ الكنسي | أعمال الرسل | `#2D5878` | `#7FB2D9` |
| `--g-paul` | رسائل بولس | رومية – فليمون | `#4B3D63` | `#B3A2D6` |
| `--g-general` | الرسائل العامة | العبرانيين – يهوذا | `#6E3B5A` | `#D79BBE` |
| `--g-prophecy` | النبوة | الرؤيا | `#2B2D35` | `#C9C2B0` |

Changes from legacy `BOOKS_66`: Poetry `#B39459` → `#86672A` (white text was 2.88:1); Prophets split into major and minor; Acts gets its own steel blue; Revelation moves from bronze (too close to poetry) to charcoal with a gold top cap on its spine.

```css
:root {
  --g-torah:#8C2F1E; --g-history:#9A5A24; --g-poetry:#86672A; --g-major:#4E5D32; --g-minor:#2F6153;
  --g-gospels:#1F2A44; --g-acts:#2D5878; --g-paul:#4B3D63; --g-general:#6E3B5A; --g-prophecy:#2B2D35;
  --on-genre:#FFFFFF;
}
[data-theme="night"], [data-theme="contrast"] {
  --g-torah:#E0806C; --g-history:#E09A5C; --g-poetry:#D9B46A; --g-major:#A9BC7E; --g-minor:#7CC3AE;
  --g-gospels:#8FA6D6; --g-acts:#7FB2D9; --g-paul:#B3A2D6; --g-general:#D79BBE; --g-prophecy:#C9C2B0;
  --on-genre:#111318;
}
```
Each book element carries `data-genre="torah|history|..."`, and CSS resolves `--c: var(--g-<genre>)`. The build MUST NOT write genre hex into HTML.

**Literary-section colours inside a book** (e.g. Matthew's three divisions): cycle `--brand`, `--navy`, `--agreed-fg`, `--likely-fg`, `--debated-fg` in that order. Never invent new hues per book.

### 2.4 Spacing, radii, sizing, motion, layers

```css
:root {
  /* 4 px base spacing */
  --sp-1:4px; --sp-2:8px; --sp-3:12px; --sp-4:16px; --sp-5:20px; --sp-6:24px;
  --sp-7:28px; --sp-8:32px; --sp-10:40px; --sp-12:48px; --sp-16:64px; --sp-20:80px;

  /* Radii */
  --r-xs:5px;   /* inline Greek chips, kbd */
  --r-sm:8px;   /* buttons, inputs, lex cards */
  --r-md:14px;  /* cards, panels */
  --r-lg:20px;  /* page panels, readers */
  --r-pill:999px;

  /* Hit targets */
  --hit:44px;           /* minimum touch target */
  --hit-compact:32px;   /* desktop-only dense controls (font size buttons) */

  /* Layout */
  --wrap:1260px; --gutter:20px; --rail:280px; --measure:42rem;
  --header-h:62px; --bar-h:56px; --mob-nav-h:62px;

  /* Motion */
  --t-fast:150ms; --t-base:240ms; --ease:cubic-bezier(.2,.7,.2,1);

  /* Z-index layers (only these values are allowed) */
  --z-base:0; --z-raised:1; --z-sticky:40; --z-mob-nav:50; --z-popover:80;
  --z-drawer:90; --z-modal:95; --z-toast:100; --z-skip:110;
}
@media (min-width:760px) { :root { --gutter:24px; } }
@media (prefers-reduced-motion:reduce) {
  :root { --t-fast:0ms; --t-base:0ms; }
  html { scroll-behavior:auto; }
}
```

### 2.5 Type tokens (detail in §3)

```css
:root {
  --f-display:'Readex Pro', 'IBM Plex Sans Arabic', system-ui, sans-serif;
  --f-ui:'IBM Plex Sans Arabic', 'Segoe UI', Tahoma, system-ui, sans-serif;
  --f-scripture:'Noto Naskh Arabic', 'Amiri', 'Traditional Arabic', serif;
  --f-greek:'Noto Serif', 'Gentium Plus', 'Times New Roman', serif;
  --f-hebrew:'Noto Serif Hebrew', 'SBL Hebrew', 'Times New Roman', serif;

  --scale:1;   /* user font scale, one of .9 1 1.1 1.2 1.3 */

  /* Chrome sizes: fixed, never scaled */
  --fs-micro:12px; --fs-meta:13px; --fs-ui:14px; --fs-ui-lg:15px;
  /* Content sizes: multiplied by --scale */
  --fs-body:calc(16px * var(--scale));
  --fs-prose:calc(17px * var(--scale));
  --fs-scr-card:calc(21px * var(--scale));
  --fs-scr-flow:calc(22px * var(--scale));
  /* Display */
  --fs-h1:clamp(26px, 3.2vw, 36px);
  --fs-h2:22px; --fs-h3:19px; --fs-h4:16px;
}
```

---

<a id="3-type"></a>
## 3. Arabic & multilingual typography

### 3.1 Families and roles

| Role | Family | Weights loaded | Used for |
|---|---|---|---|
| Display | Readex Pro | 600, 700 | h1–h4, chapter numbers, unit ranges, verse refs, lockup |
| UI & prose | IBM Plex Sans Arabic | 400, 500, 600 | Everything that is not a heading, Scripture, or original language |
| Scripture | Noto Naskh Arabic | 400, 700 | Van Dyck text only (vocalized). 700 only for the hero key verse in print |
| Greek | Noto Serif (greek, greek-ext subsets) | 400, 600 | `lang="el"` |
| Hebrew | Noto Serif Hebrew | 400, 600 | `lang="he"` (niqqud supported) |

The prototype loads Plex 700 and Readex 500; neither is needed. Drop them. Georgia and Times New Roman lack full polytonic Greek coverage (breathing marks and accents on Βίβλος γενέσεως render with fallback glyphs on many Android devices), so Noto Serif replaces them.

### 3.2 Loading strategy (fast mobile LCP)

1. **Self-host** WOFF2 files in `/assets/fonts/` (copy from Fontsource packages at build time). No Google Fonts request at runtime: it removes two DNS lookups, works offline, and avoids third-party requests.
2. Arabic subset files only (`unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF`) plus a Latin subset for «Sola» and citations.
3. Preload only what paints above the fold:
   - All pages: Plex 400 Arabic.
   - Chapter and lesson pages: also Naskh 400 Arabic.
4. Greek and Hebrew fonts are declared but not preloaded; the browser fetches them only when a `lang="el"`/`lang="he"` element is rendered (deep study only).
5. `font-display: swap` for UI and display; `font-display: optional` is NOT allowed for Scripture (vocalization must not reflow to a fallback that lacks tashkeel spacing).

```css
@font-face {
  font-family:'Noto Naskh Arabic'; font-style:normal; font-weight:400; font-display:swap;
  src:url('/assets/fonts/noto-naskh-arabic-arabic-400.woff2') format('woff2');
  unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFF;
}
/* fallback metric matching to cut layout shift */
@font-face {
  font-family:'Naskh Fallback'; src:local('Arial'); size-adjust:108%; ascent-override:110%; descent-override:55%;
}
```
```html
<link rel="preload" href="/assets/fonts/ibm-plex-sans-arabic-arabic-400.woff2" as="font" type="font/woff2" crossorigin>
<!-- chapter & lesson templates only -->
<link rel="preload" href="/assets/fonts/noto-naskh-arabic-arabic-400.woff2" as="font" type="font/woff2" crossorigin>
```

### 3.3 Type scale

| Token | Size | Line height | Family / weight | Use |
|---|---|---|---|---|
| `--fs-h1` | clamp(26 → 36 px) | 1.25 | Readex 700 | Page title (one per page) |
| `--fs-h2` | 22 px | 1.35 | Readex 700 | Panel heads, home section titles |
| `--fs-h3` | 19 px | 1.4 | Readex 700 | Unit headers, card titles |
| `--fs-h4` | 16 px | 1.45 | Readex 600 | Sub-blocks, drawer sections |
| `--fs-prose` | 17 px × scale | 1.85 | Plex 400 | Lessons, intros, long commentary |
| `--fs-body` | 16 px × scale | 1.75 | Plex 400 | Notes lists, card bodies |
| `--fs-ui-lg` | 15 px | 1.6 | Plex 500 | Nav links, vox body |
| `--fs-ui` | 14 px | 1.55 | Plex 500 | Buttons, rail items, tabs |
| `--fs-meta` | 13 px | 1.5 | Plex 500 | Breadcrumbs, metadata, lex descriptions |
| `--fs-micro` | 12 px | 1.4 | Plex 600 | Tags, rail labels, counts. **Floor for Arabic** |
| `--fs-scr-card` | 21 px × scale | 2.05 | Naskh 400 | Scripture inside verse cards |
| `--fs-scr-flow` | 22 px × scale | 2.2 | Naskh 400 | Continuous reader |
| Hero key verse | 18 px (mobile) / 20 px (≥760) | 1.9 | Naskh 400 | Hero pull card |

No letter-spacing on any Arabic text, ever (it breaks joining). Latin-only labels MAY use `letter-spacing: .02em`.

### 3.4 Scripture rules (tashkeel never clips)

```css
.s-scripture, .s-flow {
  font-family:var(--f-scripture);
  font-feature-settings:normal;       /* keep the font's own mark positioning */
  font-synthesis:none;                /* no fake bold/italic */
  word-spacing:.04em;                 /* gives shadda + kasra room between words */
  text-align:start;                   /* never justify: browsers stretch spaces, not kashida */
  overflow:visible;                   /* never clip marks */
  hyphens:none;
  text-wrap:pretty;
}
.s-scripture { font-size:var(--fs-scr-card); line-height:2.05; padding:14px 18px; }
.s-flow      { font-size:var(--fs-scr-flow); line-height:2.2; }
.s-flow .s-verse { padding-block:2px; box-decoration-break:clone; -webkit-box-decoration-break:clone; }
```

MUST NOT on any element containing Scripture: `overflow:hidden`, `line-height` < 2.0, `height` fixed, `-webkit-line-clamp` (use word-boundary truncation at build time instead), `text-transform`, `letter-spacing`, `font-style:italic`.

Highlight backgrounds on verses use `padding-block:2px` and `box-decoration-break:clone` so the highlight covers marks above and below on wrapped lines.

### 3.5 Original languages

```css
.s-gk {                                  /* inline chip inside Arabic prose */
  font-size:1.04em; font-weight:600; padding:1px 6px; border-radius:var(--r-xs);
  background:var(--bg-subtle); color:var(--ink); unicode-bidi:isolate; white-space:nowrap;
}
.s-gk:lang(el) { font-family:var(--f-greek); }
.s-gk:lang(he) { font-family:var(--f-hebrew); font-size:1.12em; line-height:1; }
```

Markup contract:
```html
<span class="s-gk" lang="el" dir="ltr">Βίβλος γενέσεως</span>
<span class="s-gk" lang="he" dir="rtl">עִמָּנוּ אֵל</span>
```
- `lang` MUST match the script (the prototype's `<span lang="el">صفة</span>` is wrong: Arabic text gets `lang="ar"` or no lang).
- `dir="ltr"` for Greek, `dir="rtl"` for Hebrew, always with `unicode-bidi:isolate` so neighbouring Arabic punctuation does not jump.
- Transliteration, when shown, goes in a following `<span class="s-translit" dir="ltr">bíblos genéseōs</span>` set in Plex 400 at `--fs-meta` in `--muted`. Never italic: the Arabic UI font has no italic, so the browser would fake one.

### 3.6 User font scaling

- Two buttons, `أ−` and `أ+`, step through five values: `.9, 1, 1.1, 1.2, 1.3`. Default `1`.
- The value is written to `html` as `style="--scale:1.1"` and persisted in `localStorage['sola:v1:scale']`.
- Only content tokens (`--fs-body`, `--fs-prose`, `--fs-scr-*`) scale. Chrome stays fixed so the header and rail do not break.
- Buttons get `aria-disabled="true"` at the limits; a polite live region announces «حجم الخط ١١٠٪».
- The browser's own zoom must still work: never set `maximum-scale` or `user-scalable=no`.

---

<a id="4-layout"></a>
## 4. Global layout, navigation & responsive grid

### 4.1 Breakpoints

| Name | Min width | What changes |
|---|---|---|
| base | 0 | Single column, bottom tab bar, compact header |
| `sm` | 600 px | Descriptor lockup shows; two-column card grids |
| `md` | 760 px | Gutter 24 px; OT matrix becomes 3 columns; `kbd` hints show |
| `lg` | 960 px | Desktop header nav; bottom bar hidden; sticky study rail (280 px) |
| `xl` | 1260 px | Wrap reaches its max; home grids go to 3–4 columns |

Use exactly these four values in media queries. Container queries (`@container`) are allowed inside components (e.g. `.s-lex-grid`).

### 4.2 Page shell

```html
<!doctype html>
<html lang="ar" dir="rtl" data-theme="paper">
<head>
  <script>/* inline, before CSS: prevents theme/scale/mode flash */
  (function(d){try{var s=localStorage;var t=s.getItem('sola:v1:theme');if(t)d.dataset.theme=t;
  var k=s.getItem('sola:v1:scale');if(k)d.style.setProperty('--scale',k);
  var m=s.getItem('sola:v1:mode');d.dataset.mode=(m==='qt'||m==='ds')?m:'ds';}catch(e){d.dataset.mode='ds'}
  d.dataset.js='1';})(document.documentElement);</script>
  <link rel="stylesheet" href="/assets/sola.core.[hash].css">
  <link rel="stylesheet" href="/assets/sola.chapter.[hash].css"><!-- per template -->
</head>
<body>
  <a class="s-skip" href="#main">تخطَّ إلى المحتوى</a>
  <header class="s-header">…</header>
  <div class="s-context">…</div>          <!-- only on book/chapter/lesson pages -->
  <main id="main" class="l-wrap">…</main>
  <footer class="s-footer">…</footer>
  <nav class="s-tabbar">…</nav>           <!-- hidden ≥ 960 -->
  <div class="s-drawer" hidden>…</div>
  <dialog class="s-search">…</dialog>
  <div class="s-toast" role="status" aria-live="polite" hidden></div>
  <svg hidden><!-- inline symbol sprite, only symbols used on this page --></svg>
</body>
</html>
```

Mode lives on `<html data-mode>` (not `body`) so the inline script sets it before first paint.

```css
@layer layout {
.l-wrap { max-width:var(--wrap); margin-inline:auto; padding-inline:var(--gutter); }
.l-workspace { display:grid; gap:28px; padding-block:28px 64px; align-items:start; }
@media (min-width:960px) {
  .l-workspace { grid-template-columns:var(--rail) minmax(0,1fr); }
  .l-workspace > .s-rail { position:sticky; top:calc(var(--bar-h) + 18px); }
}
.l-prose { max-width:var(--measure); }
.l-grid { display:grid; gap:16px; grid-template-columns:repeat(auto-fill, minmax(var(--min,260px), 1fr)); }
body { padding-block-end:calc(var(--mob-nav-h) + env(safe-area-inset-bottom)); }
@media (min-width:960px) { body { padding-block-end:0; } }
}
```

### 4.3 Desktop header vs. mobile tab bar (no duplication)

**Five destinations, one list, two presentations.**

| # | Label | Icon | href |
|---|---|---|---|
| 1 | الرئيسية | `i-home` | `/` |
| 2 | خلوة اليوم (mobile: خلوتي) | `i-sunrise` | `/today.html` |
| 3 | الكتاب المقدس (mobile: الكتاب) | `i-bible` | `/bible.html` (hub linking OT/NT) |
| 4 | النظرة العامة (mobile: الدروس) | `i-route` | `/overview.html` |
| 5 | استكشف | `i-map` | `/explore.html` (tree, maps, explainers, people, glossary, harmony, topics, library) |

Utilities (search, notes) are not destinations. They sit in the header on every viewport.

| Viewport | Header contents | Bottom bar |
|---|---|---|
| < 960 px | Compact lockup · (spacer) · search icon button · notes icon button | 5 destinations |
| ≥ 960 px | Lockup with descriptor · 5 nav links · search pill with `/` · notes button with dot | hidden |

There is exactly one notes trigger and one search trigger per viewport.

```html
<header class="s-header">
  <div class="l-wrap s-header__in">
    <a class="s-brand" href="/" aria-label="لمجد الله، الصفحة الرئيسية">
      <span class="s-brand__tile"><svg class="s-ic"><use href="#i-logo"/></svg></span>
      <span class="s-brand__name">لمجد الله <span aria-hidden="true">·</span> <span lang="en">Sola</span></span>
      <span class="s-brand__sub">دراسة الكتاب المقدس من منظور مُصلَح</span>
    </a>
    <nav class="s-nav" aria-label="الأقسام الرئيسية">
      <a href="/">الرئيسية</a>
      <a href="/today.html">خلوة اليوم</a>
      <a href="/bible.html" aria-current="page">الكتاب المقدس</a>
      <a href="/overview.html">النظرة العامة <span class="s-count">٧٤</span></a>
      <a href="/explore.html">استكشف</a>
    </nav>
    <div class="s-header__tools">
      <button type="button" class="s-search-pill" data-open="search" aria-haspopup="dialog" aria-keyshortcuts="/">
        <svg class="s-ic"><use href="#i-search"/></svg><span>ابحث في الكتاب...</span><kbd>/</kbd>
      </button>
      <button type="button" class="s-iconbtn s-iconbtn--search" data-open="search" aria-label="بحث"><svg class="s-ic"><use href="#i-search"/></svg></button>
      <button type="button" class="s-notes-btn" data-open="drawer" aria-haspopup="dialog" aria-controls="drawer">
        <svg class="s-ic"><use href="#i-notebook"/></svg><span class="s-notes-btn__label">ملاحظاتي</span>
        <span class="s-dot" data-has-notes hidden></span>
      </button>
    </div>
  </div>
</header>
```
```css
.s-header { height:var(--header-h); background:var(--surface); border-block-end:1px solid var(--line); }
.s-header__in { height:100%; display:flex; align-items:center; gap:16px; }
.s-nav { display:none; margin-inline:auto; gap:6px; }
.s-nav a { padding:7px 14px; border-radius:var(--r-sm); font-size:var(--fs-ui-lg); font-weight:500; color:var(--ink-2); }
.s-nav a:hover { background:var(--bg-subtle); color:var(--ink); }
.s-nav a[aria-current="page"] { background:var(--brand-soft); color:var(--brand); font-weight:600; }
.s-search-pill, .s-notes-btn__label, .s-brand__sub { display:none; }
@media (min-width:600px) { .s-brand__sub { display:inline; } }
@media (min-width:960px) {
  .s-nav, .s-search-pill, .s-notes-btn__label { display:flex; }
  .s-iconbtn--search { display:none; }
}

.s-tabbar {
  position:fixed; inset-inline:0; bottom:0; z-index:var(--z-mob-nav);
  height:calc(var(--mob-nav-h) + env(safe-area-inset-bottom)); padding-block-end:env(safe-area-inset-bottom);
  display:grid; grid-template-columns:repeat(5,1fr);
  background:var(--surface); border-block-start:1px solid var(--line);
}
.s-tabbar a { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px;
  min-height:var(--hit); font-size:var(--fs-micro); font-weight:500; color:var(--muted); }
.s-tabbar a[aria-current="page"] { color:var(--brand); font-weight:700; }
.s-tabbar a[aria-current="page"] .s-ic { stroke-width:2.2; }
@media (min-width:960px) { .s-tabbar { display:none; } }
```

`aria-current="page"` is set by the build for the destination that owns the current URL (book and chapter pages belong to «الكتاب المقدس»; `/tree.html` belongs to «استكشف»).

### 4.4 Icon set (24 × 24, stroke 1.85)

```css
.s-ic { width:20px; height:20px; fill:none; stroke:currentColor; stroke-width:1.85;
        stroke-linecap:round; stroke-linejoin:round; flex-shrink:0; }
```

Each symbol is unambiguous; no two concepts share a glyph.

| id | Concept | Path data |
|---|---|---|
| `i-logo` | Brand (open book) | `M12 5c-3.5-2.2-7.5-2.8-10-2v16c2.5-.8 6.5-.2 10 2 3.5-2.2 7.5-2.8 10-2V3c-2.5-.8-6.5-.2-10 2z M12 5v16` |
| `i-home` | Home | `M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z` |
| `i-sunrise` | Quiet time | `M12 3v3 M4.2 7.2l2.1 2.1 M19.8 7.2l-2.1 2.1 M2 17h20 M6 17a6 6 0 0 1 12 0 M8 21h8` |
| `i-bible` | Bible (closed book + ribbon) | `M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3 M14 3v6l-1.5-1-1.5 1V3` |
| `i-route` | Overview / lessons | `M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M18 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M8 6h7a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h7` |
| `i-map` | Explore | `M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14` |
| `i-search` | Search | `M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M20 20l-4.2-4.2` |
| `i-voices` | Commentators | `M4 5h11a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9l-4 3v-3H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M16 9h4a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-1v3l-4-3h-4a1 1 0 0 1-1-1v-1` |
| `i-columns` | Theology & debates | `M3 9 12 4l9 5 M4 9h16 M6 9v9 M10 9v9 M14 9v9 M18 9v9 M3 20h18` |
| `i-notebook` | Notes | `M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6z M6 3v18 M10 8h5 M10 12h5` |
| `i-sprout` | Apply (عِش النص) | `M12 21v-9 M12 12C12 8 9 5 4 5c0 4 3 7 8 7z M12 14c0-3 2.5-5.5 7-5.5 0 3.5-2.5 5.5-7 5.5z` |
| `i-lines` | Full text reader | `M4 6h16 M4 10h16 M4 14h16 M4 18h10` |
| `i-exegesis` | Verse-by-verse | `M4 6h9 M4 10h6 M4 14h5 M16 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M21 20l-2.2-2.2` |
| `i-bulb` | Main idea | `M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6V16h5.4v-.5c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3z` |
| `i-bridge` | Christ & OT | `M3 18c3-6 6-9 9-9s6 3 9 9 M3 18h18 M8 18v-4 M12 18V9 M16 18v-4` |
| `i-lexicon` | Original language | `M4 18 8 6l4 12 M5.4 14h5.2 M15 6h5 M17.5 6v12 M15 18h5` |
| `i-glossary` | Glossary | `M4 4h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2z M4 18a2 2 0 0 1 2-2h12 M9 13l2-5 2 5 M9.7 11.5h2.6` |
| `i-tree` | Family tree | `M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M6 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M18 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4z M12 7v5 M6 17v-2a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v2` |
| `i-people` | People deck | `M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M3 20a6 6 0 0 1 12 0 M16 5a3 3 0 0 1 0 6 M21 20a6 6 0 0 0-4-5.6` |
| `i-pin` | Map place | `M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z` |
| `i-harmony` | Gospel harmony | `M3 4h4v16H3z M10 4h4v16h-4z M17 4h4v16h-4z` |
| `i-copy` | Copy | `M10 8h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2` |
| `i-share` | Share | `M6 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z M18 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z M18 15.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z M8.2 10.9l7.6-3.8 M8.2 13.1l7.6 3.8` |
| `i-print` | Print | `M7 9V3h10v6 M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2 M7 14h10v7H7z` |
| `i-link` | Cross-reference | `M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1` |
| `i-type` | Display settings (Aa) | `M3 18 7.5 6 12 18 M4.7 14h5.6 M14 18v-5.5a2.5 2.5 0 0 1 5 0V18 M14 15h5` |
| `i-close` | Close | `M6 6l12 12 M18 6 6 18` |
| `i-check` | Done / committed | `M5 12.5l4.5 4.5L19 7.5` |
| `i-forward` | Next (points LEFT in RTL) | `M15 6l-6 6 6 6` |
| `i-back` | Previous (points RIGHT in RTL) | `M9 6l6 6-6 6` |

The site is RTL-only, so arrows are drawn in their RTL direction; never flip icons with `transform:scaleX(-1)`. Text arrows follow the same logic: `← التالي`, `السابق →`.

The build collects the symbols each page uses and inlines one hidden `<svg>` sprite before `</body>`. No icon font, no external sprite request.

### 4.5 Sticky context bar

Shown on book, chapter, and lesson pages. It replaces any second header.

```html
<div class="s-context" role="region" aria-label="سياق الصفحة">
  <div class="l-wrap s-context__in">
    <nav class="s-crumbs" aria-label="مسار الصفحة">
      <ol>
        <li><a href="/nt.html">العهد الجديد</a></li>
        <li><a href="/book/matthew.html">إنجيل متى</a></li>
        <li><span aria-current="page">الأصحاح ١</span></li>
      </ol>
    </nav>
    <div class="s-context__controls">
      <div class="s-seg" role="radiogroup" aria-label="وضع القراءة">
        <button type="button" role="radio" data-mode="qt" aria-checked="false" tabindex="-1">الخلوة اليومية</button>
        <button type="button" role="radio" data-mode="ds" aria-checked="true"  tabindex="0">الدراسة المعمّقة</button>
      </div>
      <button type="button" class="s-iconbtn" data-open="display" aria-haspopup="dialog" aria-label="إعدادات العرض">
        <svg class="s-ic"><use href="#i-type"/></svg>
      </button>
    </div>
  </div>
</div>
```
```css
.s-context { position:sticky; top:0; z-index:var(--z-sticky); min-height:var(--bar-h);
  background:color-mix(in srgb, var(--surface) 92%, transparent); backdrop-filter:blur(12px);
  border-block-end:1px solid var(--line); padding-block:10px; }
.s-crumbs ol { display:flex; flex-wrap:wrap; gap:7px; margin:0; padding:0; list-style:none; font-size:var(--fs-meta); color:var(--muted); }
.s-crumbs li + li::before { content:"›"; margin-inline-end:7px; color:var(--line-strong); }
.s-crumbs [aria-current] { color:var(--ink); font-weight:600; }
```
On ≥ 960 px the font-size and theme controls are shown inline (as in the prototype). Below 960 px they collapse into the `i-type` button, which opens a small popover with `أ−`/`أ+` and the four swatches. This removes the wrapping clutter the prototype shows on phones.

### 4.6 Global search modal

- Opens with `/` (when focus is not in a text field), `Ctrl/⌘ K`, the search pill, or the header icon.
- Native `<dialog>` with `showModal()`: focus trap, `Escape` and backdrop close for free.
- Three result groups in this order: **آيات** (reference parser), **صفحات** (books, chapters, lessons, tools), **مفردات وشخصيات** (glossary, people).
- Index: `search-index.json`, generated at build, split per testament (`search-ot.json`, `search-nt.json`, `search-site.json`), fetched on first open and cached by the service worker.

```html
<dialog class="s-search" aria-labelledby="searchTitle">
  <form method="dialog" class="s-search__box" role="search">
    <h2 id="searchTitle" class="u-sr">بحث في الموقع</h2>
    <svg class="s-ic"><use href="#i-search"/></svg>
    <input type="search" name="q" autocomplete="off" enterkeyhint="search"
           placeholder="شاهد مثل يو ٣: ١٦، أو كلمة، أو شخصية"
           role="combobox" aria-expanded="false" aria-controls="searchList" aria-autocomplete="list">
    <button value="close" class="s-iconbtn" aria-label="إغلاق"><svg class="s-ic"><use href="#i-close"/></svg></button>
  </form>
  <ul id="searchList" class="s-search__list" role="listbox" aria-label="النتائج"></ul>
  <p class="s-search__hint">اكتب اسم السفر مختصراً ثم الأصحاح والآية · <kbd>↑</kbd><kbd>↓</kbd> للتنقل · <kbd>Enter</kbd> للفتح</p>
</dialog>
```

**Arabic normalisation (index and query use the same function):**
```js
export function norm(s){
  return s.normalize('NFC')
    .replace(/[ً-ٰٟۖ-ۭ]/g,'')  // tashkeel & Quranic marks
    .replace(/ـ/g,'')                               // tatweel
    .replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
    .replace(/[٠-٩]/g,d=>'0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)])
    .replace(/\s+/g,' ').trim().toLowerCase();
}
```

**Reference parser** (accepts `يو ٣: ١٦`، `يوحنا 3:16`، `١كو ١٣`، `مت ١: ١٨-٢٥`):
```js
const RX = /^([١٢٣123]?\s?[؀-ۿ]+(?:\s[؀-ۿ]+)?)\s*(\d+)(?:\s*[:：،]\s*(\d+)(?:\s*[-–]\s*(\d+))?)?$/;
export function parseRef(input, BOOKS){            // BOOKS: alias(normalised) -> {slug, name, chapters}
  const m = norm(input).match(RX); if(!m) return null;
  const book = BOOKS.get(m[1].replace(/\s/g,'')); if(!book) return null;
  const ch = +m[2]; if(ch < 1 || ch > book.chapters) return null;
  return { book, ch, v1: m[3] ? +m[3] : null, v2: m[4] ? +m[4] : null,
           href: `/book/${book.slug}/${ch}.html${m[3] ? '#v'+m[3] : ''}` };
}
```
Alias table (all normalised, without spaces): full names plus the Van Dyck abbreviations
`تك خر لا عد تث يش قض را ١صم ٢صم ١مل ٢مل ١اخ ٢اخ عز نح اس اي مز ام جا نش اش ار مرا حز دا هو يوء عا عو يون مي نا حب صف حج زك ملا · مت مر لو يو اع رو ١كو ٢كو غل اف في كو ١تس ٢تس ١تي ٢تي تي فل عب يع ١بط ٢بط ١يو ٢يو ٣يو يه رو`
(«رو» is ambiguous between رومية and الرؤيا: map `رو` → رومية and `رؤ`/`رؤيا` → الرؤيا, and show both when the query is `رو` alone).

### 4.7 Notes & progress drawer

Slide-over from the inline-end (left) edge; a modal `<dialog>` so focus is trapped and `Escape` closes.

```html
<dialog id="drawer" class="s-drawer" aria-labelledby="drawerTitle">
  <div class="s-drawer__head">
    <h2 id="drawerTitle">ملاحظاتي وتقدّمي</h2>
    <button type="button" class="s-iconbtn" data-close aria-label="إغلاق"><svg class="s-ic"><use href="#i-close"/></svg></button>
  </div>
  <p class="s-drawer__privacy">تُحفظ ملاحظاتك وتقدّمك على هذا الجهاز فقط، بلا حساب وبلا إرسال لأي خادم.</p>
  <section aria-labelledby="dCommit"><h3 id="dCommit">التزاماتي هذا الأسبوع</h3><ul data-commit-list></ul></section>
  <section aria-labelledby="dNote">
    <h3 id="dNote"><label for="note">ملاحظتي على متى ١</label></h3>
    <textarea id="note" rows="8" data-note-key="MAT.1" placeholder="اكتب تأملك، أو صلاتك، أو الفكرة التي لمستك..."></textarea>
    <p class="s-save" aria-live="polite">✓ محفوظ تلقائياً على جهازك</p>
  </section>
  <section aria-labelledby="dProg"><h3 id="dProg">تقدّمي</h3><div data-progress></div></section>
  <div class="s-drawer__foot">
    <button type="button" class="s-btn s-btn--ghost" data-export>تصدير ملاحظاتي (ملف نصي)</button>
    <button type="button" class="s-btn s-btn--primary" data-print>طباعة ورقة الدراسة</button>
  </div>
</dialog>
```
```css
.s-drawer { position:fixed; inset-block:0; inset-inline-end:0; inset-inline-start:auto; margin:0;
  width:min(420px,100%); height:100dvh; max-height:none; padding:24px; border:0;
  background:var(--surface); color:var(--ink); box-shadow:var(--shadow-lg); }
.s-drawer::backdrop { background:var(--scrim); }
.s-drawer[open] { animation:s-slide-in var(--t-base) var(--ease); }
@keyframes s-slide-in { from { transform:translateX(-100%); } } /* RTL: end edge is the left */
```
Notes save on `input` with a 400 ms debounce; the dot on the notes button shows when any `sola:v1:note:*` key is non-empty. "Export" downloads a `.txt` of all notes (the user's only backup, since nothing leaves the device).

---

<a id="5-components"></a>
## 5. Component library

### 5.0 Naming convention

| Prefix | Meaning | Example |
|---|---|---|
| `s-` | Component block | `.s-verse-card` |
| `s-block__el` | Element inside a block (BEM double underscore) | `.s-verse-card__ref` |
| `s-block--mod` | Visual variant | `.s-tag--agreed` |
| `l-` | Layout primitive | `.l-wrap`, `.l-workspace` |
| `u-` | Single-purpose utility | `.u-sr`, `.u-nowrap` |
| `is-` / `has-` | Runtime state (set by JS) | `.is-key`, `.is-active` |
| `data-*` | JS hooks and data (never style JS by class) | `data-tab`, `data-vox` |

No version numbers in class or file names (`v2/v3/v5/h6/h7` end here). ARIA state attributes (`aria-selected`, `aria-pressed`, `aria-checked`) are the styling hooks for state wherever one exists.

### 5.1 Buttons

| Variant | Class | Spec |
|---|---|---|
| Primary | `.s-btn--primary` | bg `--brand`, text `--on-brand`, 600, hover `--brand-hover` |
| Secondary | `.s-btn--secondary` | bg `--surface`, 1 px `--line-strong`, text `--ink` |
| Ghost | `.s-btn--ghost` | transparent, text `--ink-2`, hover `--bg-subtle` |
| On band | `.s-btn--onband` | bg `rgba(255,255,255,.08)`, 1 px `--band-line`, text `--band-ink` |
| Icon | `.s-iconbtn` | 40 × 40 (44 on touch), radius `--r-sm`, needs `aria-label` |

```css
.s-btn { display:inline-flex; align-items:center; justify-content:center; gap:8px;
  min-height:40px; padding:8px 16px; border-radius:var(--r-sm); font:600 var(--fs-ui)/1.2 var(--f-ui);
  border:1px solid transparent; transition:background var(--t-fast), border-color var(--t-fast), color var(--t-fast); }
@media (pointer:coarse) { .s-btn, .s-iconbtn { min-height:var(--hit); min-width:var(--hit); } }
.s-btn--primary { background:var(--brand); color:var(--on-brand); }
.s-btn--primary:hover { background:var(--brand-hover); }
.s-btn--secondary { background:var(--surface); border-color:var(--line-strong); color:var(--ink); }
.s-btn--secondary:hover { background:var(--bg-subtle); }
.s-btn--ghost { color:var(--ink-2); } .s-btn--ghost:hover { background:var(--bg-subtle); color:var(--ink); }
.s-btn[aria-disabled="true"], .s-btn:disabled { opacity:.5; cursor:not-allowed; }
:where(a,button,input,textarea,select,summary,[tabindex]):focus-visible {
  outline:2px solid var(--focus); outline-offset:2px; border-radius:var(--r-xs);
}
```
States: rest, hover, focus-visible (outline, never removed), active (`transform:translateY(1px)`), disabled (`aria-disabled` keeps it focusable for screen readers when the reason matters), pressed (`aria-pressed="true"`: bg `--agreed-fg`, text `#fff`, leading `i-check`).

### 5.2 Segmented control (mode switch, gospel picker)

Pattern: WAI-ARIA radio group with roving `tabindex`. Arrow keys move **and** select. In RTL, `ArrowLeft` moves to the next option (visually left), `ArrowRight` to the previous.

```css
.s-seg { display:inline-flex; padding:3px; border-radius:10px; background:var(--bg-subtle); border:1px solid var(--line); }
.s-seg > [role="radio"] { padding:5px 13px; border-radius:7px; font-size:var(--fs-meta); font-weight:500; color:var(--muted); }
.s-seg > [aria-checked="true"] { background:var(--surface); color:var(--ink); font-weight:600; box-shadow:var(--shadow-sm); }
.s-seg > [data-mode="ds"][aria-checked="true"] { color:var(--brand); }
```

### 5.3 Filter chips

Used for the application arena, shelf genre filter, chapter-grid filter. They are toggle buttons in a labelled group (not tabs: they filter one list, they do not swap panels).

```html
<div class="s-chips" role="group" aria-label="مجال الحياة">
  <button type="button" class="s-chip" aria-pressed="true"  data-filter="all">الكل</button>
  <button type="button" class="s-chip" aria-pressed="false" data-filter="online">الهاتف ووسائل التواصل</button>
  <button type="button" class="s-chip" aria-pressed="false" data-filter="home">البيت والعائلة</button>
  <button type="button" class="s-chip" aria-pressed="false" data-filter="work">العمل والقرارات</button>
</div>
<p class="u-sr" aria-live="polite" data-filter-status>يُعرض ٢ من ٣ تطبيقات</p>
```
```css
.s-chip { min-height:34px; padding:6px 14px; border-radius:var(--r-pill); border:1px solid var(--line);
  background:var(--surface); font-size:var(--fs-meta); font-weight:500; color:var(--ink-2); }
.s-chip[aria-pressed="true"] { background:var(--brand); border-color:var(--brand); color:var(--on-brand); }
.s-chip[data-genre] { border-inline-start:4px solid var(--c); }
```

### 5.4 Epistemic & tradition tags

| Class | Label | Meaning | Colours |
|---|---|---|---|
| `.s-tag--agreed` | متفق عليه | Settled consensus across orthodox commentators | `--agreed-*` |
| `.s-tag--likely` | الرأي الراجح | Best-supported view where others exist | `--likely-*` |
| `.s-tag--debated` | قضية تفسيرية | Genuine interpretive question; views are shown | `--debated-*` |
| `.s-tag--key` | آية محورية / الآية المفتاحية | Structural key verse | `--gold-soft` bg, `--gold-ink` text, `--gold` border |
| `.s-tag--reformed` | مُصلَح | Voice or reading from the Reformed tradition | `--brand-soft` bg, `--brand` text |
| `.s-tag--dispensational` | تدبيري | Brethren/dispensational reading (shown fairly) | `--bg-subtle` bg, `--ink-2` text, `--line-strong` border |
| `.s-tag--confession` | إقرار وستمنستر ٨: ٢ | Confessional anchor | `--surface-2` bg, `--navy` text |
| `.s-tag--soon` | قريباً | Upcoming lesson/content | `--bg-subtle`, `--muted` |

```html
<span class="s-tag s-tag--debated"><svg class="s-ic s-ic--xs" aria-hidden="true"><use href="#i-columns"/></svg>قضية تفسيرية</span>
```
```css
.s-tag { display:inline-flex; align-items:center; gap:4px; padding:2px 9px; border-radius:var(--r-pill);
  font:600 var(--fs-micro)/1.6 var(--f-ui); white-space:nowrap; border:1px solid transparent; }
.s-tag--agreed  { background:var(--agreed-bg);  color:var(--agreed-fg); }
.s-tag--likely  { background:var(--likely-bg);  color:var(--likely-fg); }
.s-tag--debated { background:var(--debated-bg); color:var(--debated-fg); }
.s-tag--key     { background:var(--gold-soft);  color:var(--gold-ink); border-color:color-mix(in srgb,var(--gold) 40%,transparent); }
.s-tag--reformed{ background:var(--brand-soft); color:var(--brand); border-color:color-mix(in srgb,var(--brand) 25%,transparent); }
.s-ic--xs { width:13px; height:13px; }
```
Rules: colour is never the only signal (the text label is always present; in print, tags get a 1 px border in their fg colour). At most **two** epistemic tags per card head. A tag legend appears once per page in the panel head, not on every card. Tags are `<span>`, not buttons; if they need an explanation, a single "ماذا تعني هذه العلامات؟" disclosure in the panel head explains all of them.

### 5.5 Continuous Scripture reader

```html
<section class="s-reader" aria-labelledby="readerTitle">
  <h2 id="readerTitle" class="s-reader__pericope">سجل نسب يسوع المسيح <span>(١–١٧)</span></h2>
  <p class="s-flow" lang="ar">
    <span class="s-verse" id="v1" data-v="1"><a class="s-vn" href="#v1" aria-label="الآية ١، خيارات">١</a>كِتَابُ مِيلَادِ يَسُوعَ ٱلْمَسِيحِ ٱبْنِ دَاوُدَ ٱبْنِ إِبْراهِيمَ:</span>
    …
    <span class="s-verse is-key" id="v21" data-v="21"><a class="s-vn" href="#v21" aria-label="الآية ٢١، خيارات">٢١</a>فَسَتَلِدُ ٱبْنًا وَتَدْعُو ٱسْمَهُ يَسُوعَ. لِأَنَّهُ يُخَلِّصُ شَعْبَهُ مِنْ خَطَايَاهُمْ».</span>
    <span class="s-verse" id="v23" data-v="23"><a class="s-vn" href="#v23" aria-label="الآية ٢٣، خيارات">٢٣</a>«هُوَذَا ٱلْعَذْرَاءُ تَحْبَلُ وَتَلِدُ ٱبْنًا، وَيَدْعُونَ ٱسْمَهُ <button type="button" class="s-gloss" data-term="emmanuel" aria-haspopup="dialog">عِمَّانُوئِيلَ</button>» ٱلَّذِي تَفْسِيرُهُ: ٱللهُ مَعَنَا.</span>
  </p>
</section>
```
```css
.s-reader { background:var(--surface); border:1px solid var(--line); border-radius:var(--r-lg);
  padding:28px clamp(20px,4vw,44px); box-shadow:var(--shadow-sm); }
.s-reader__pericope { display:flex; align-items:center; gap:10px; margin:22px 0 10px;
  font:700 17px/1.4 var(--f-display); color:var(--brand); }
.s-reader__pericope:first-child { margin-block-start:0; }
.s-reader__pericope::after { content:""; flex:1; height:1px; background:var(--line); }
.s-reader__pericope span { font-weight:500; color:var(--muted); font-size:var(--fs-meta); }
.s-verse { border-radius:6px; padding-inline:2px; transition:background var(--t-fast); }
.s-verse:target, .s-verse.is-selected { background:var(--brand-soft); outline:1px solid color-mix(in srgb,var(--brand) 35%,transparent); }
.s-verse.is-key { background:var(--gold-soft); box-shadow:inset 0 -2px 0 color-mix(in srgb,var(--gold) 55%,transparent); }
.s-vn { font:700 .58em/1 var(--f-display); color:var(--brand); margin-inline-end:5px; vertical-align:.35em;
  padding:2px 3px; border-radius:4px; text-decoration:none; }
.s-vn:hover { background:var(--brand-soft); }
.s-gloss { font:inherit; color:inherit; background:none; border:0; padding:0 2px; cursor:help;
  border-block-end:2px dotted var(--gold); }
.s-gloss:hover { background:var(--gold-soft); border-radius:4px; }
```

**Interaction contract**

- The verse number `.s-vn` is the only focusable element per verse (one tab stop per verse, real link, deep-linkable `#v21`).
- Activating `.s-vn` selects the verse and opens the **verse action popover**: نسخ الآية · مشاركة · شواهد مرتبطة · انتقل للتفسير (DS only) · أضف ملاحظة.
- Copy output strips verse numbers and appends the reference: `فَسَتَلِدُ ٱبْنًا... (متى ١: ٢١)`. Copy from `textContent` of the verse minus `.s-vn`, never `innerText` of the span (the prototype copies the number too).
- Share uses `navigator.share({ text, url })` when available, else copies the URL with `#v21`.
- Selecting a range: Shift-activate a second number selects the range and the actions apply to `١: ١٨–٢١`.
- Glossary words are real `<button>`s inside the verse; clicks on them never trigger verse selection (delegate with `if (e.target.closest('.s-gloss')) return;`).
- The prototype makes the whole span clickable; that is not keyboard reachable. Do not copy that pattern.

**Glossary popover**

```html
<div class="s-pop" id="pop-emmanuel" role="dialog" aria-labelledby="popT" hidden>
  <div class="s-pop__head"><span class="s-tag s-tag--key">قاموس الكلمات الكتابية</span>
    <button type="button" class="s-iconbtn" data-close aria-label="إغلاق"><svg class="s-ic"><use href="#i-close"/></svg></button></div>
  <h3 id="popT">عِمَّانُوئِيل <span class="s-gk" lang="el" dir="ltr">Ἐμμανουήλ</span></h3>
  <p>اسم عبري مركّب <span class="s-gk" lang="he" dir="rtl">עִמָּנוּ אֵל</span> معناه: <b>الله معنا</b>. ورد في إش ٧: ١٤ و٨: ٨، ويعلن متى تحققه في تجسد المسيح.</p>
  <p class="s-pop__src">المصدر: <cite lang="en" dir="ltr">Easton's Bible Dictionary</cite> (١٨٩٧) · <a href="/glossary.html#emmanuel">المدخل كاملاً ←</a></p>
</div>
```
Position: anchored below the word on ≥ 760 px (CSS anchor positioning with a JS fallback); bottom sheet (`inset-inline:16px; bottom:calc(var(--mob-nav-h) + 16px)`) on phones. Focus moves to the heading on open, returns to the trigger on close; `Escape` closes; outside click closes.

### 5.6 Deep-study verse card & pericope unit

**Coverage rule (MUST):** units are contiguous and together cover every verse of the chapter. The prototype skips ١: ٧–١٥; the build's `check-deep` must fail on gaps.

```html
<section class="s-unit" aria-labelledby="u3">
  <header class="s-unit__head">
    <span class="s-unit__range">الآيات ١٦–٢٥</span>
    <h3 id="u3">كسر إيقاع النسب وميلاد عمانوئيل</h3>
    <p class="s-unit__sub">ابن داود شرعاً · وابن الله بالروح القدس</p>
  </header>

  <article class="s-verse-card is-key" id="dv18" aria-labelledby="dv18-ref">
    <div class="s-verse-card__top">
      <h4 class="s-verse-card__ref" id="dv18-ref">متى ١: ١٨–٢١</h4>
      <span class="s-tag s-tag--key">الآية المفتاحية (٢١)</span>
      <span class="s-tag s-tag--agreed">متفق عليه</span>
      <div class="s-verse-card__actions">
        <button type="button" class="s-btn s-btn--ghost s-btn--sm" data-copy="#dv18 .s-scripture"><svg class="s-ic"><use href="#i-copy"/></svg>نسخ</button>
      </div>
    </div>
    <p class="s-scripture"><span id="dv19" class="s-anchor"></span><sup>١٨</sup>أَمَّا وِلَادَةُ يَسُوعَ…</p>
    <ul class="s-notes">
      <li><b>برّ يوسف الممزوج بالرحمة (ع ١٩):</b> …</li>
    </ul>
    <div class="s-lex-grid">…</div>
    <div class="s-views">…</div>   <!-- only when an interpretive question exists -->
  </article>

  <div class="s-vox" data-vox>…</div>  <!-- ONE per unit, after the last card -->
</section>
```
```css
.s-unit { margin-block-end:34px; }
.s-unit__head { display:flex; flex-wrap:wrap; align-items:center; gap:12px; margin-block-end:14px;
  padding-block-end:10px; border-block-end:2px solid var(--line); }
.s-unit__range { font:700 var(--fs-meta)/1 var(--f-display); padding:6px 11px; border-radius:7px;
  background:var(--ink); color:var(--bg); }
.s-unit__head h3 { font:700 var(--fs-h3)/1.4 var(--f-display); margin:0; }
.s-unit__sub { margin:0; margin-inline-start:auto; color:var(--muted); font-size:var(--fs-meta); }

.s-verse-card { background:var(--surface); border:1px solid var(--line); border-radius:var(--r-md);
  padding:20px 24px; margin-block-end:14px; box-shadow:var(--shadow-sm); scroll-margin-top:calc(var(--bar-h) + 24px); }
.s-verse-card.is-key { border-inline-start:4px solid var(--gold); }
.s-verse-card__top { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-block-end:12px; }
.s-verse-card__ref { margin:0; font:700 var(--fs-ui)/1.3 var(--f-display); color:var(--brand); }
.s-verse-card__actions { margin-inline-start:auto; display:inline-flex; gap:6px; }
.s-scripture { margin:0 0 16px; border-radius:var(--r-sm); background:var(--surface-2);
  border-inline-start:3px solid var(--line-strong); }
.s-scripture sup { font:700 12px/1 var(--f-display); color:var(--brand); margin-inline-end:5px; }
.s-anchor { scroll-margin-top:calc(var(--bar-h) + 24px); }
.s-notes { margin:0; padding-inline-start:20px; display:flex; flex-direction:column; gap:9px;
  color:var(--ink-2); font-size:var(--fs-body); }
.s-notes li::marker { color:var(--gold); }
```

**Lexical (word study) cards**

```html
<div class="s-lex-grid">
  <div class="s-lex">
    <div class="s-lex__head">
      <span class="s-lex__word" lang="el" dir="ltr">Ἰησοῦν</span>
      <span class="s-lex__lemma" lang="he" dir="rtl">יְהוֹשֻׁעַ</span>
    </div>
    <span class="s-lex__gloss">يسوع (يهوه يخلّص)</span>
    <span class="s-lex__parse">اسم علم · حالة النصب</span>
    <p class="s-lex__desc">الصيغة اليونانية لاسم «يشوع»، والملاك يكشف تحقيقه الكامل.</p>
    <a class="s-lex__more" href="https://www.blueletterbible.org/lexicon/g2424/kjv/tr/0-1/" lang="en" dir="ltr">G2424</a>
  </div>
</div>
```
```css
.s-lex-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:10px;
  margin-block-start:16px; padding-block-start:14px; border-block-start:1px dashed var(--line); }
.s-lex { background:var(--bg); border:1px solid var(--line); border-radius:var(--r-sm); padding:10px 14px;
  display:flex; flex-direction:column; gap:4px; }
.s-lex__head { display:flex; justify-content:space-between; align-items:baseline; gap:8px; }
.s-lex__word { font-size:19px; font-weight:600; color:var(--brand); }
.s-lex__word:lang(el) { font-family:var(--f-greek); } .s-lex__word:lang(he) { font-family:var(--f-hebrew); font-size:21px; }
.s-lex__lemma { font-size:var(--fs-micro); color:var(--muted); }
.s-lex__gloss { font-weight:700; font-size:var(--fs-ui); }
.s-lex__parse { font-size:var(--fs-micro); font-weight:600; color:var(--gold-ink); }   /* was gold: failed AA */
.s-lex__desc { margin:2px 0 0; font-size:var(--fs-meta); line-height:1.65; color:var(--ink-2); }
```
Data contract (from the deep-study files): `{ word, lang:'el'|'he', lemma, lemmaLang, gloss, parse, desc, strong? }`. `check-deep` already validates 16,000+ words; it MUST also validate that `lang` matches the script of `word` (regex `\p{Script=Greek}` / `\p{Script=Hebrew}`).

**Comparative views (`.s-views`)**

```html
<div class="s-views" role="group" aria-labelledby="vw23">
  <div class="s-views__head"><b id="vw23">قراءتان لنبوة إشعياء ٧: ١٤</b><span class="s-tag s-tag--debated">قضية تفسيرية</span></div>
  <div class="s-views__cols">
    <div class="s-view"><h5>١. نبوة مباشرة مفردة</h5><p>…</p><p class="s-view__arg"><b>حجتها:</b> …</p></div>
    <div class="s-view is-preferred"><h5>٢. التحقيق النمطي المزدوج <span class="s-tag s-tag--likely">الرأي الراجح</span></h5><p>…</p><p class="s-view__arg"><b>حجتها:</b> …</p></div>
  </div>
  <p class="s-views__common"><b>ما نتفق عليه:</b> …</p>
</div>
```
```css
.s-views { margin-block-start:16px; background:var(--surface-2); border:1px solid var(--line); border-radius:var(--r-sm); padding:14px 16px; }
.s-views__head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-block-end:10px; font-size:var(--fs-ui); }
.s-views__cols { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:12px; }
.s-view { background:var(--surface); border:1px solid var(--line); border-radius:var(--r-sm); padding:12px 14px; }
.s-view.is-preferred { border-color:color-mix(in srgb,var(--likely-fg) 45%,transparent); }
.s-view h5 { margin:0 0 4px; font:700 var(--fs-ui)/1.5 var(--f-display); }
.s-view p { margin:0 0 6px; font-size:var(--fs-meta); color:var(--ink-2); line-height:1.7; }
.s-views__common { margin:10px 0 0; padding-block-start:10px; border-block-start:1px solid var(--line); font-size:var(--fs-meta); }
```
Each view MUST state its argument (`.s-view__arg`). Order: the preferred (Reformed-majority) view last, so the reader meets the alternative first and fairly. The «ما نتفق عليه» line is required when a dispensational view is one of the columns.

### 5.7 Commentators panel (`.s-vox`): unit-level, deduplicated

```html
<section class="s-vox" data-vox aria-labelledby="vox-u3">
  <div class="s-vox__top">
    <h4 class="s-vox__title" id="vox-u3"><svg class="s-ic"><use href="#i-voices"/></svg>ماذا قال المفسرون؟ <span>(١٦–٢٥)</span></h4>
    <div class="s-vox__tabs" role="tablist" aria-label="المفسرون">
      <button type="button" role="tab" id="t-u3-calvin" aria-controls="p-u3-calvin" aria-selected="true" tabindex="0">كالفن <span class="s-tag s-tag--reformed">مُصلَح</span></button>
      <button type="button" role="tab" id="t-u3-mhenry" aria-controls="p-u3-mhenry" aria-selected="false" tabindex="-1">ماثيو هنري <span class="s-tag s-tag--reformed">مُصلَح</span></button>
      <button type="button" role="tab" id="t-u3-guzik" aria-controls="p-u3-guzik" aria-selected="false" tabindex="-1">ديفيد جوزيك</button>
    </div>
  </div>
  <div class="s-vox__body" role="tabpanel" id="p-u3-calvin" aria-labelledby="t-u3-calvin" tabindex="0" data-rights="public">
    <p class="s-vox__who"><b>جون كالفن</b> <small>مُصلِح جنيف (١٥٠٩–١٥٦٤)</small></p>
    <p>… (٦–١٠ جمل بصياغتنا) …</p>
    <p class="s-vox__src">المصدر: <cite lang="en" dir="ltr">Commentary on a Harmony of the Evangelists</cite> · <a href="https://www.ccel.org/…" rel="noopener" target="_blank">افتح المصدر ↗</a></p>
  </div>
  <div class="s-vox__body" role="tabpanel" id="p-u3-guzik" aria-labelledby="t-u3-guzik" tabindex="0" data-rights="copyright">…</div>
</section>
```

Rules:
1. **One `.s-vox` per pericope unit**, placed after the unit's last verse card. Never inside each verse card. The title shows the unit range.
2. Tab order: Reformed public-domain voices first (chronological: Calvin, Matthew Henry, Gill, Keil & Delitzsch, Ryle, Hodge, Owen), then modern voices.
3. `data-rights="copyright"` bodies: ≤ 3 sentences, source link **required**. `data-rights="public"`: 6–10 sentences. `check-voices` enforces sentence counts per `data-rights`.
4. Dedup: the build hashes each normalised body; the same hash may appear only once per page (`check-dupes`, §8.4).
5. Divergence note when a voice departs from the Reformed reading: `<p class="s-vox__note">(القراءة المُصلَحة: … · إقرار وستمنستر ١١: ١)</p>` styled `--fs-meta`, `--muted`, 1 px dashed top border.
6. When a book has a thin source for a commentator (e.g. the incomplete Calvin file for Malachi), simply omit his tab for units he does not cover. Never show an empty tab.
7. Lifespans in Arabic-Indic digits. Living authors show a role, not dates.

```css
.s-vox { margin-block-start:16px; background:var(--surface); border:1px solid var(--line-strong);
  border-radius:var(--r-md); overflow:hidden; box-shadow:var(--shadow-sm); }
.s-vox__top { background:var(--surface-2); padding:12px 18px; border-block-end:1px solid var(--line);
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; }
.s-vox__title { margin:0; display:flex; align-items:center; gap:8px; font:700 var(--fs-ui)/1.4 var(--f-ui); }
.s-vox__title span { color:var(--muted); font-weight:500; }
.s-vox__tabs { display:flex; flex-wrap:wrap; gap:6px; }
.s-vox__tabs [role="tab"] { display:inline-flex; align-items:center; gap:6px; padding:5px 12px; border-radius:7px;
  border:1px solid var(--line); background:var(--surface); font-size:var(--fs-meta); font-weight:500; color:var(--ink-2); }
.s-vox__tabs [aria-selected="true"] { background:var(--ink); border-color:var(--ink); color:var(--bg); }
.s-vox__tabs [aria-selected="true"] .s-tag--reformed { background:transparent; color:inherit; border-color:currentColor; }
.s-vox__body { padding:18px 22px; font-size:var(--fs-ui-lg); color:var(--ink-2); }
.s-vox__body p { margin:0 0 10px; }
.s-vox__src { font-size:var(--fs-meta); color:var(--muted); padding-block-start:8px; border-block-start:1px solid var(--line); }
.s-vox__src a { color:var(--brand); font-weight:600; }
```
Without JS, all panels are visible stacked with their author headings (progressive enhancement, §7.3).

### 5.8 OT → NT fulfilment matrix

```html
<ol class="s-ot" aria-label="شواهد العهد القديم في متى ١">
  <li class="s-ot__row">
    <div class="s-ot__col"><small>النص الأصلي · إشعياء ٧: ١٤</small><h3>آية عمانوئيل</h3><p>علامة الله لبيت داود الخائف…</p></div>
    <div class="s-ot__col"><small>في متى ١: ٢٢–٢٣</small><h3>الله معنا</h3><p>الحبل بالروح القدس…</p></div>
    <div class="s-ot__col s-ot__col--fulfil"><small>التحقيق في المسيح</small><span class="s-tag s-tag--agreed">متفق عليه</span><p>التجسد الحقيقي…</p></div>
  </li>
</ol>
```
```css
.s-ot { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:14px; counter-reset:ot; }
.s-ot__row { background:var(--surface); border:1px solid var(--line); border-radius:var(--r-md); padding:18px 20px; display:grid; gap:14px; }
@media (min-width:760px) {
  .s-ot__row { grid-template-columns:1fr 1fr 1fr; }
  .s-ot__col:not(:last-child) { position:relative; }
  .s-ot__col:not(:last-child)::after { content:"←"; position:absolute; inset-inline-end:-12px; top:28px; color:var(--gold); }
}
.s-ot__col small { display:block; font-size:var(--fs-micro); font-weight:700; color:var(--muted); margin-block-end:4px; }
.s-ot__col h3 { margin:0 0 4px; font:700 var(--fs-ui-lg)/1.4 var(--f-display); }
.s-ot__col--fulfil { background:var(--gold-soft); padding:12px 14px; border-radius:var(--r-sm); }
```
Column order is the reading order of salvation history: OT text → NT use → fulfilment in Christ, flowing right to left. On mobile the arrows become `↓` (stacked). OT quotations in «» must pass `check-quotes` like any other Van Dyck text.

### 5.9 Practical application (عِش النص)

```html
<section class="s-apply" aria-labelledby="applyT">
  <!-- chips from 5.3 -->
  <div class="s-apply__grid" data-filter-target>
    <article class="s-app-card" data-arenas="online home">
      <h3>١. استر ولا تفضح <span class="s-app-card__ref">مت ١: ١٩ · «وَلَمْ يَشَأْ أَنْ يُشْهِرَهَا»</span></h3>
      <p>ظن يوسف أن مريم أخطأت، ومع ذلك اختار الستر لا الفضيحة. ويرى ماثيو هنري أن من يقع تحت الشبهة يُعامَل برفق، وأن العتاب إن لزم يكون بلا ضجيج.</p>
      <div class="s-app-card__step">
        <p><b>خطوة الأسبوع:</b> امتنع عن إعادة إرسال أي رسالة أو لقطة شاشة تفضح خطأ زميل أو قريب.</p>
        <button type="button" class="s-btn s-btn--primary" aria-pressed="false" data-commit="MAT.1.a1">ألتزم بها هذا الأسبوع</button>
      </div>
    </article>
  </div>
  <aside class="s-commit-box" aria-labelledby="cbT" hidden data-commit-box>
    <h3 id="cbT">التزامي هذا الأسبوع</h3>
    <ul data-commit-list></ul>
    <div class="s-commit-box__actions">
      <button type="button" class="s-btn s-btn--secondary" data-commit-copy>نسخ كنص</button>
      <button type="button" class="s-btn s-btn--secondary" data-commit-ics>أضف تذكيراً للتقويم (.ics)</button>
      <button type="button" class="s-btn s-btn--ghost" data-print>طباعة</button>
    </div>
  </aside>
  <section class="s-prayer" aria-labelledby="prT">
    <h3 id="prT">صلِّ بكلمات هذا الأصحاح</h3>
    <ol class="s-prayer__steps"><li><b>سبّح:</b> …</li><li><b>اعترف:</b> …</li><li><b>اشكر:</b> …</li><li><b>اطلب:</b> …</li></ol>
  </section>
</section>
```
Rules: maximum one commitment selected per chapter (selecting a second replaces the first after a confirm toast with undo); commitments expire on Sunday 00:00 local time and move to "التزامات سابقة"; the `.ics` export is generated client-side with a weekly `RRULE` reminder (no server). Arena values: `online`, `home`, `work`, `church`, `heart` (inner life). The commit button text and `aria-pressed` change together; the toast is the live announcement.

```css
.s-app-card { background:var(--surface); border:1px solid var(--line); border-radius:var(--r-md); padding:22px; box-shadow:var(--shadow-sm); }
.s-app-card h3 { margin:0 0 8px; font:700 18px/1.5 var(--f-display); }
.s-app-card__ref { display:block; font:500 var(--fs-meta)/1.6 var(--f-ui); color:var(--muted); }
.s-app-card__step { margin-block-start:14px; padding:12px 16px; border-radius:var(--r-sm); background:var(--brand-soft);
  display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; }
.s-app-card__step p { margin:0; flex:1 1 260px; }
.s-btn[data-commit][aria-pressed="true"] { background:var(--agreed-fg); color:#fff; }
```

### 5.10 Study rail & tabbed canvas

Rail = `tablist` (vertical on ≥ 960 px, horizontal scroll strip below). Canvas panels = `tabpanel`.

```html
<aside class="s-rail">
  <div class="s-rail__card">
    <p class="s-rail__label" id="railL">أقسام الأصحاح <span class="s-tag s-tag--reformed" data-mode-badge>معمّقة</span></p>
    <div role="tablist" aria-labelledby="railL" aria-orientation="vertical" class="s-rail__nav">
      <button role="tab" id="tab-comm" aria-controls="panel-comm" aria-selected="true" data-ds-only>
        <svg class="s-ic"><use href="#i-exegesis"/></svg><span>التفسير آية بآية</span><span class="s-rail__badge">يوناني</span></button>
      <button role="tab" id="tab-read"   aria-controls="panel-read"   aria-selected="false" tabindex="-1"><svg class="s-ic"><use href="#i-lines"/></svg><span>نص الأصحاح كاملاً</span></button>
      <button role="tab" id="tab-idea"   aria-controls="panel-idea"   aria-selected="false" tabindex="-1"><svg class="s-ic"><use href="#i-bulb"/></svg><span>الفكرة ومسار الأصحاح</span></button>
      <button role="tab" id="tab-christ" aria-controls="panel-christ" aria-selected="false" tabindex="-1" data-ds-only><svg class="s-ic"><use href="#i-bridge"/></svg><span>المسيح والعهد القديم</span></button>
      <button role="tab" id="tab-theo"   aria-controls="panel-theo"   aria-selected="false" tabindex="-1" data-ds-only><svg class="s-ic"><use href="#i-columns"/></svg><span>اللاهوت ومسائل الخلاف</span></button>
      <button role="tab" id="tab-apply"  aria-controls="panel-apply"  aria-selected="false" tabindex="-1"><svg class="s-ic"><use href="#i-sprout"/></svg><span>عِش النص وصلاة</span></button>
    </div>
  </div>
  <div class="s-rail__card" data-ds-only>
    <p class="s-rail__label">الانتقال إلى آية <small>الذهبي = آية محورية</small></p>
    <nav class="s-vgrid" aria-label="الانتقال إلى آية">
      <a href="#dv1" class="is-key" aria-label="الآية ١، آية محورية">١</a>
      <a href="#dv2">٢</a> …
    </nav>
  </div>
</aside>
```
```css
[data-mode="qt"] [data-ds-only] { display:none !important; }
.s-rail { display:flex; flex-direction:column; gap:18px; }
.s-rail__card { background:var(--surface); border:1px solid var(--line); border-radius:var(--r-md); padding:14px; box-shadow:var(--shadow-sm); }
.s-rail__label { display:flex; justify-content:space-between; align-items:center; margin:0 0 8px; padding-inline:8px;
  font-size:var(--fs-micro); font-weight:700; color:var(--muted); }
.s-rail__nav { display:flex; gap:4px; overflow-x:auto; scroll-snap-type:x proximity; }
@media (min-width:960px) { .s-rail__nav { flex-direction:column; overflow:visible; } }
.s-rail__nav [role="tab"] { display:flex; align-items:center; gap:10px; width:100%; min-height:40px; padding:9px 11px;
  border-radius:9px; text-align:start; white-space:nowrap; font-size:var(--fs-ui); font-weight:500; color:var(--ink-2); scroll-snap-align:start; }
.s-rail__nav [role="tab"]:hover { background:var(--bg-subtle); color:var(--ink); }
.s-rail__nav [aria-selected="true"] { background:var(--brand-soft); color:var(--brand); font-weight:600; }
.s-rail__badge { margin-inline-start:auto; font-size:var(--fs-micro); padding:1px 6px; border-radius:4px; background:var(--gold-soft); color:var(--gold-ink); font-weight:600; }
.s-vgrid { display:grid; grid-template-columns:repeat(6,1fr); gap:5px; }
.s-vgrid a { height:34px; display:grid; place-items:center; border-radius:6px; border:1px solid var(--line); background:var(--bg);
  font-size:var(--fs-meta); font-weight:500; color:var(--ink-2); }
.s-vgrid a:hover { border-color:var(--brand); color:var(--brand); background:var(--brand-soft); }
.s-vgrid a.is-key { border-color:var(--gold); background:var(--gold-soft); color:var(--gold-ink); font-weight:700; }
.s-vgrid a[aria-current="true"] { outline:2px solid var(--brand); outline-offset:1px; }  /* scroll-spy */
```
The verse scrubber lists **every** verse (1–25), not a sample; its buttons link to the verse anchor in the deep cards. A scroll-spy (IntersectionObserver) sets `aria-current="true"` on the visible verse.

Tab keyboard: `ArrowDown/ArrowUp` (vertical) and `ArrowLeft/ArrowRight` (horizontal, RTL-aware), `Home`, `End`; activation follows focus. The active tab is mirrored in the URL as `?t=comm` via `history.replaceState`, so links like `/book/matthew/1.html?t=theo#dv23` open the right panel.

**Mode switching rules.**
- `qt` shows tabs: النص كاملاً (default) · الفكرة · عِش النص وصلاة. `ds` shows all six, default التفسير آية بآية.
- Switching to `qt` while on a DS-only tab moves to النص كاملاً. Switching to `ds` keeps the current tab if it exists (the prototype jumps to التفسير every time, which loses the reader's place; do not copy).
- A dismissible banner in QT mode: «أنت في وضع الخلوة اليومية. لإظهار التفسير والكلمات الأصلية ومسائل الخلاف: [تفعيل الدراسة المعمّقة]».
- Mode persists in `sola:v1:mode` across the whole site.

### 5.11 Hero bands

```html
<section class="s-hero" style="--accent:var(--g-gospels)">
  <div class="l-wrap s-hero__grid">
    <div class="s-hero__title">
      <span class="s-hero__num" aria-hidden="true">١</span>
      <div>
        <p class="s-hero__eyebrow">إنجيل متى · القسم الأول: تقديم الملك (١: ١ – ٤: ١٦)</p>
        <h1>نسب يسوع وميلاده</h1>
        <p class="s-hero__meta"><span>٢٥ آية</span><span>نحو ٣ دقائق قراءة</span><span>ترجمة فاندايك (١٨٦٥)</span></p>
      </div>
    </div>
    <aside class="s-kv" aria-labelledby="kvL">
      <p class="s-kv__label" id="kvL">الآية المفتاحية · متى ١: ٢١</p>
      <blockquote class="s-kv__text">«فَسَتَلِدُ ٱبْنًا وَتَدْعُو ٱسْمَهُ يَسُوعَ. لِأَنَّهُ يُخَلِّصُ شَعْبَهُ مِنْ خَطَايَاهُمْ».</blockquote>
      <p class="s-kv__foot"><span>الاسم يعلن المهمة: الخلاص من الخطايا</span><a href="?t=comm#dv18">تفسير الآية ←</a></p>
    </aside>
  </div>
</section>
```
```css
.s-hero { position:relative; overflow:hidden; color:var(--band-ink); padding-block:34px 30px;
  background:linear-gradient(135deg,var(--band-1) 0%,var(--band-2) 100%); border-block-end:3px solid var(--accent, var(--band-rule)); }
.s-hero::before { content:""; position:absolute; inset-inline-end:-80px; top:-120px; width:380px; height:380px;
  border-radius:50%; border:1px solid rgba(215,196,154,.14); pointer-events:none; }
.s-hero__grid { display:grid; gap:24px; align-items:center; }
@media (min-width:960px) { .s-hero__grid { grid-template-columns:1fr 380px; } }
.s-hero__title { display:flex; align-items:flex-start; gap:18px; }
.s-hero__num { display:grid; place-items:center; min-width:72px; height:72px; border-radius:16px;
  font:700 46px/1 var(--f-display); color:var(--band-gold); background:rgba(215,196,154,.1); border:1px solid rgba(215,196,154,.28); }
.s-hero__eyebrow { margin:0; font-size:var(--fs-meta); font-weight:500; color:var(--band-gold); }
.s-hero h1 { margin:4px 0 8px; font:700 var(--fs-h1)/1.25 var(--f-display); }
.s-hero__meta { display:flex; flex-wrap:wrap; gap:0; margin:0; font-size:var(--fs-meta); color:var(--band-muted); }
.s-hero__meta span + span::before { content:"·"; margin-inline:10px; }
.s-kv { background:rgba(255,255,255,.05); border:1px solid var(--band-line); border-radius:var(--r-md); padding:16px 18px; }
.s-kv__label { margin:0 0 6px; font-size:var(--fs-micro); font-weight:600; color:var(--band-gold); }
.s-kv__text { margin:0; font:400 18px/1.9 var(--f-scripture); color:#fff; }
@media (min-width:760px) { .s-kv__text { font-size:20px; } }
.s-kv__foot { margin:8px 0 0; display:flex; justify-content:space-between; gap:10px; font-size:12.5px; color:var(--band-muted); }
.s-kv__foot a { color:var(--band-gold); font-weight:500; }
```
The `--accent` bottom rule takes the book's genre colour (the prototype's fixed `#B39459` becomes the fallback).

### 5.12 Pager (previous / next)

```html
<nav class="s-pager" aria-label="التنقل بين الأصحاحات">
  <a class="s-pager__prev" href="/book/malachi/4.html" rel="prev"><small>→ الأصحاح السابق</small><b>ملاخي ٤</b></a>
  <a class="s-pager__next" href="/book/matthew/2.html" rel="next"><small>الأصحاح التالي ←</small><b>متى ٢: المجوس والهروب إلى مصر</b></a>
</nav>
```
Prev sits at inline-start (right), next at inline-end (left). If one side is missing, render an empty `<span>` so the other keeps its side. Crossing a book boundary is allowed (Malachi 4 → Matthew 1), and the label then includes the book name.

### 5.13 Cards (generic)

`.s-card` (surface, 1 px line, `--r-md`, `--shadow-sm`, padding 20 px). `.s-card--link` adds hover lift `translateY(-2px)`, `--line-strong` border, `--shadow-md`; the whole card is clickable via a stretched link (`.s-card__link::after { content:""; position:absolute; inset:0; }`), never by wrapping block content in `<a>` with nested interactive elements.

### 5.14 Entity chips (people, places)

```html
<a class="s-entity" href="/people.html#abraham" data-kind="person"><span class="s-entity__mono" aria-hidden="true">إ</span>إبراهيم</a>
<span class="s-entity" data-kind="person"><span class="s-entity__mono" aria-hidden="true">ل</span>لاوي</span>  <!-- no page yet: plain chip -->
```
The renderer looks the id up in the people/tree index. Found → `<a>`. Not found → `<span>` and a build **warning** (not an error) listed in `reports/missing-entities.txt`. This is how Levi in Malachi 2 stays in the chapter without breaking `check-links`.

### 5.15 Toast

Single `role="status"` region, bottom inline-start (right), above the tab bar on mobile (`bottom: calc(var(--mob-nav-h) + 16px)`), auto-hides after 2,600 ms, pauses on hover/focus, optional action button (`تراجع`). Never use toasts for errors that need action; use inline messages.

### 5.16 Local storage contract

| Key | Value | Notes |
|---|---|---|
| `sola:v1:theme` | `paper` \| `light` \| `night` \| `contrast` | Default from `prefers-color-scheme` (dark → night) and `prefers-contrast: more` (→ contrast) |
| `sola:v1:scale` | `0.9`–`1.3` | |
| `sola:v1:mode` | `qt` \| `ds` | |
| `sola:v1:last` | `{"href","label","ts"}` | Written on every chapter/lesson visit; powers "تابع من حيث توقفت" |
| `sola:v1:note:{OSIS}.{ch}` | string | e.g. `sola:v1:note:Matt.1` |
| `sola:v1:commits` | `[{"id","text","ref","week"}]` | |
| `sola:v1:progress` | `{"Matt.1":"read"|"studied", "ep-12":"done"}` | |
| `sola:v1:qt-banner` | `"dismissed"` | |

All access goes through one `store.js` wrapper (`get`, `set`, `remove`, `migrate`) wrapped in `try/catch`, because storage can be disabled or full. One-time migration on load: `sola_v8_mode → sola:v1:mode`, `sola_v8_commits → sola:v1:commits`, `sola_v8_note_matt1 → sola:v1:note:Matt.1`, `sola.note.Matt.1 → sola:v1:note:Matt.1`; then delete the old keys.

### 5.17 Printable one-page study handout (A4)

Printing a chapter page (the drawer button or `Ctrl+P`) produces a single A4 sheet: header strip, key verse, main idea, outline by unit, three observation questions, the chosen application, the user's note, and blank lines.

```css
@layer print {
@page { size:A4; margin:16mm 14mm 14mm; }
@media print {
  :root { --scale:1 !important; }
  html { background:#fff !important; }
  html, [data-theme] { /* force paper tokens */
    --bg:#fff; --surface:#fff; --surface-2:#F7F3EB; --ink:#000; --ink-2:#222; --muted:#444;
    --line:#BBB; --line-strong:#888; --brand:#8C2F1E; --gold:#9A7632; --gold-ink:#6B501B; }
  body { font-size:10.5pt; line-height:1.6; padding:0; }
  .s-header, .s-context, .s-tabbar, .s-rail, .s-pager, .s-toast, .s-drawer, .s-search,
  .s-vox, .s-lex-grid, .s-verse-card__actions, .s-chips, .s-btn, [data-no-print] { display:none !important; }
  [data-print-only] { display:block !important; }
  .s-hero { background:none !important; color:#000; border-block-end:2pt solid #8C2F1E; padding:0 0 6mm; }
  .s-hero h1 { font-size:20pt; } .s-hero__num { display:none; }
  .s-kv { border:1pt solid #9A7632; background:#FBF6EC; }
  .s-kv__text { color:#000; font-size:13pt; }
  .s-scripture, .s-flow { font-size:12.5pt; line-height:2; }
  .s-tag { border:1px solid currentColor; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  .s-card, .s-verse-card, .s-app-card, .s-ot__row { break-inside:avoid; box-shadow:none; }
  h2, h3 { break-after:avoid; }
  a[href^="http"]::after { content:" (" attr(href) ")"; font-size:8pt; color:#444; word-break:break-all; }
  .s-handout__lines { height:42mm; background:repeating-linear-gradient(to bottom,transparent 0 8mm,#BBB 8mm calc(8mm + .5pt)); }
  .s-handout__foot { position:fixed; bottom:0; inset-inline:0; font-size:8pt; color:#555; display:flex; justify-content:space-between; }
}
}
```
The handout block (`<section class="s-handout" data-print-only hidden>`) is generated at build from the chapter data; JS fills in the user's note and commitment just before `window.print()` (`beforeprint` event). Body text never drops below 10 pt; if the content overflows one page, the outline is shortened first, never the Scripture.

---

<a id="6-pages"></a>
## 6. Page-by-page blueprints

Every template uses the shell in §4.2. Sections are listed top to bottom in DOM order (which is also the reading and tab order).

### 6.1 Homepage: `index.html`

| # | Section | Layout | Content & rules |
|---|---|---|---|
| 1 | Header | §4.3 | `aria-current` on الرئيسية |
| 2 | Hero band | `.s-hero` 2 cols ≥ 960 (text start, verse-of-day card end) | Eyebrow «لمجد الله · Sola»; h1 «ادرس الكتاب المقدس بوضوح وبساطة وعمق»; lede (Plex 17 px, `--band-muted`, max 36rem); actions: primary «ابدأ خلوة اليوم ←», on-band «تصفّح الأسفار»; a large search field that opens the search dialog. End column: today's verse card (`.s-kv`), chosen by day-of-year from a curated list of 365 refs |
| 3 | تابع من حيث توقفت | One wide card | Built hidden; JS fills from `sola:v1:last` and reveals. If empty, show the static «ابدأ من هنا: متى ١» card. Shows mode used last time and a thin RTL progress bar (fills from the right) |
| 4 | ثلاث طرق للدراسة | `.l-grid` 1/3 cols | Three doors: الخلوة اليومية (`i-sunrise`), الدراسة المعمّقة (`i-exegesis`), الأطلس وشجرة نسل الوعد (`i-tree`). Each: 2-line description, 3 feature bullets, one link. Choosing a door also sets the mode |
| 5 | النظرة العامة: ٧٤ درساً | Full-width strip | 11 coloured part segments (widths ∝ lesson count); below, a horizontally scrolling row of lesson pills `٠١`…`٧٤` with `scroll-snap`, starting at the right. Done lessons get `i-check`; upcoming ones are muted and not links. «افتح المنهج كاملاً ←» |
| 6 | الأسفار الستة والستون | Shelf + preview card | Genre filter chips (with All / العهد القديم / العهد الجديد). 66 spines (§6.1a). Focus/hover shows the preview card: name, genre tag, chapters, one-line summary, content availability («٢٨/٢٨ دراسة معمّقة»), «افتح السفر ←» |
| 7 | أدوات الدراسة | `.l-grid` 2/4 cols | 8 tool cards: شجرة النسل، الخرائط، الشروح المصوّرة، الشخصيات، القاموس، توافق الأناجيل، موضوعات الإقرار، المكتبة اللاهوتية. Icon, title, one line, count |
| 8 | Footer | 3 cols | About & method, sources & rights note (primary sources, public domain, Van Dyck 1865), privacy line («لا حسابات، لا تتبّع، ملاحظاتك على جهازك»), build date in Arabic-Indic |

**6.1a Proportional shelf spec.**
```css
.s-shelf { display:flex; align-items:flex-end; gap:3px; height:132px; padding:16px 14px 0; overflow-x:auto;
  background:var(--bg-subtle); border:1px solid var(--line); border-block-end:6px solid #C8B89A; border-radius:var(--r-md) var(--r-md) 4px 4px; }
.s-spine { --c:var(--g-gospels); flex:1 0 12px; min-width:11px; height:var(--h); border-radius:4px 4px 0 0; background:var(--c);
  transition:transform var(--t-fast), opacity var(--t-base); }
.s-spine[data-genre="prophecy"] { box-shadow:inset 0 3px 0 var(--gold); }
.s-spine:hover, .s-spine:focus-visible { transform:translateY(-8px); }
.s-shelf.is-filtered .s-spine:not(.is-match) { opacity:.18; }
```
Height: `--h = 24px + 100px × √(chapters / 150)` (computed at build; square root keeps Obadiah visible next to Psalms). Each spine is `<a class="s-spine" href="/book/genesis.html" data-genre="torah" style="--h:105px" aria-label="التكوين، ٥٠ أصحاحاً، التوراة">`. The shelf reads right-to-left from Genesis.

### 6.2 Testament hubs: `ot.html`, `nt.html` (and `bible.html` as the parent)

1. Context bar (crumbs only).
2. Band hero: «العهد القديم» / «العهد الجديد», book count, chapter count, one-paragraph overview, coverage meter («الدراسة المعمّقة: ٢٩٨ أصحاحاً من ٩٢٩»).
3. Genre jump chips (sticky under the context bar on mobile).
4. One section per genre: h2 with a 4 px genre bar at inline-start, then book cards (`.l-grid`, min 220 px): book name, chapters, one-line summary, three availability dots with text labels (مقدمة · خلوة · معمّقة).
5. Footer.

`bible.html` shows the two testaments side by side (two big doors) above the shelf.

### 6.3 Book landing: `book/[slug].html`

| # | Section | Rules |
|---|---|---|
| 1 | Context bar | crumbs: العهد الجديد › إنجيل متى |
| 2 | Book hero | `--accent` = genre colour. h1 «إنجيل متى»; eyebrow genre + position («السفر ١ من ٢٧ في العهد الجديد»); one-sentence thesis; key verse `.s-kv`. End column on ≥ 960: **metadata card** `<dl>`: الكاتب، التاريخ، المكان، المستلمون، عدد الأصحاحات، الموضوع المحوري، الآية المفتاحية |
| 3 | Literary structure bar | Single horizontal bar, segments ∝ chapter counts per literary section, coloured by the section cycle (§2.3); labels under each segment; each segment links to its group below. Fills right to left |
| 4 | Book introduction (concise drawer) | `<details class="s-intro" open>` on first visit, collapsed on return (remembered per book). Summary shows a 2-line abstract. Inside: horizontal tab strip with the sections the implemented intros already have: من هو الكاتب · الزمان والتاريخ · بنية السفر · العقيدة · المسيح في السفر · أصوات مُصلَحة · إقرار وستمنستر. Each panel max `--measure` |
| 5 | **Section-grouped chapter grid** | Replaces the legacy horizontal card carousel and the tiny number scrubber. For each literary section: header (colour bar, title, range «الأصحاحات ١ – ٤»), then tiles in `.l-grid` (`--min:180px`). Tile: big chapter number (Readex 700, 28 px), title (2 lines max, truncated at build), verse count, availability labels (خلوة / معمّقة / مفسرون ٦), and the reader's own status from `sola:v1:progress` (قرأته / درسته) |
| 6 | Grid filter chips | الكل · فيها دراسة معمّقة · لم أقرأها بعد (counts in Arabic-Indic) |
| 7 | Related | People in the book (entity chips), maps, explainers, lessons from the overview that cover this book |
| 8 | Pager | Previous / next book |

Chapter tile markup:
```html
<li><a class="s-ch-tile s-card--link" href="/book/matthew/1.html">
  <span class="s-ch-tile__n">١</span>
  <span class="s-ch-tile__t">نسب يسوع وميلاده</span>
  <span class="s-ch-tile__meta">٢٥ آية · <span class="s-avail">معمّقة</span> · <span class="s-avail">مفسرون ٣</span></span>
  <span class="s-ch-tile__me" data-progress-for="Matt.1" hidden></span>
</a></li>
```

### 6.4 Chapter workspace: `book/[slug]/[n].html`

```
┌──────────── header ────────────────────────────────────────────┐
├──────────── sticky context bar (crumbs · qt/ds · Aa) ──────────┤
├──────────── hero band (chapter no. · title · key verse) ───────┤
│ ┌─ rail 280 (sticky) ─┐ ┌──────── canvas ──────────────────────┐│
│ │ tablist (6 / 3)     │ │ [QT banner]                           ││
│ │ verse scrubber (DS) │ │ panel head + tag legend               ││
│ │ chapter people      │ │ active tabpanel                       ││
│ └─────────────────────┘ │ pager                                 ││
│                         └───────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────────┘
```
Right column (inline-start) is the rail; the canvas is to its left. Below 960 px the rail becomes a horizontal tab strip under the hero and the verse scrubber moves into the التفسير panel head as a collapsible `<details>`.

**Panel contents and data sources**

| Tab | Mode | Content (in order) | Data |
|---|---|---|---|
| التفسير آية بآية | DS | Panel head + legend → units (§5.6) each with verse cards, lex grids, views, and one vox panel | `deep/[book]/[ch]` + `voices/` |
| نص الأصحاح كاملاً | QT, DS | Reader (§5.5) grouped by pericope headings; cross-references toggle (off by default) | Van Dyck text |
| الفكرة ومسار الأصحاح | QT, DS | One-sentence main idea (18 px, 600) → movement outline by unit → structure infographic if any (e.g. 3 × 14 generations) → people & places chips | chapter study |
| المسيح والعهد القديم | DS | OT matrix (§5.8) | deep |
| اللاهوت ومسائل الخلاف | DS | Core doctrine card(s) with confession tag, then numbered questions with `.s-views` | deep |
| عِش النص وصلاة | QT, DS | Arena chips → app cards → commitment box → prayer steps | chapter study |

**Deep supersedes summary (MUST).** When a chapter has deep-study data, the summary study array is not rendered anywhere on the page; the QT tabs draw their main idea and applications from the deep file's own fields when present. The template has one branch:
```js
const study = ch.deep ? fromDeep(ch.deep) : fromSummary(ch.study);
```

### 6.5 Overview series: `overview.html` and `overview/ep-[n].html`

**`overview.html` (curriculum tracker)**
1. Band hero: «النظرة العامة: القصة الكبيرة قبل التفاصيل», «٧٤ درساً في ١١ جزءاً», overall progress («أنهيت ١٢ من ٧٤») from `sola:v1:progress`.
2. Part ribbon: 11 segments, each a link to its part section; the current part is outlined.
3. For each part: header with part colour (cycle the 10 genre tokens by part theme: creation/patriarchs → torah, land & kings → history, poetry, prophets, between the testaments → prophecy, life of Christ → gospels, early church → acts); then lesson rows:

```html
<li class="s-lesson" data-status="published">
  <a href="/overview/ep-12.html">
    <span class="s-lesson__n">١٢</span>
    <span class="s-lesson__t">داود الملك وعهد الله الأبدي</span>
    <span class="s-lesson__meta">٢٢ دقيقة · ٢ صم ٧ · خريطة</span>
    <span class="s-lesson__done" data-progress-for="ep-12" hidden><svg class="s-ic"><use href="#i-check"/></svg><span class="u-sr">أنهيته</span></span>
  </a>
</li>
<li class="s-lesson" data-status="upcoming" aria-disabled="true">
  <span class="s-lesson__n">٥٠</span><span class="s-lesson__t">…</span><span class="s-tag s-tag--soon">قريباً</span>
</li>
```
**Graceful upcoming lessons:** the build never generates `ep-[n].html` for an unpublished lesson and never links to it; it renders as a non-interactive row with «قريباً». `check-links` therefore stays at zero broken links without placeholder pages.

**`overview/ep-[n].html` (lesson page)**
1. Context bar: crumbs النظرة العامة › الجزء ٤ › الدرس ١٢; a lesson progress chip «١٢ / ٧٤».
2. Band hero tinted with the part accent: number, title, duration, books covered.
3. "في هذا الدرس" box: 3–5 learning outcomes.
4. Auto-generated infographics strip (from lesson metadata, no hand-made images):
   - **Chapter strip**: the chapters covered, as mini spines linking to chapter pages.
   - **Characters**: entity chips (§5.14).
   - **Map**: a static SVG thumbnail of the lesson's map with «افتح الخريطة التفاعلية ←».
   - **Timeline position**: a thin RTL timeline from creation to the early church with a marker.
5. Body: editorial prose at `--measure`, h2/h3 hierarchy, Scripture blocks in `.s-scripture`, key verses in `.s-kv` light variant.
   - Transcript clean-up is a content rule, not a style: no fillers (§1.5), no "as I said in the last episode", headings every 300–500 words, paragraphs ≤ 6 lines.
6. «للمراجعة» (3–5 questions) and «اقرأ بعد هذا الدرس» (links into chapters).
7. «أنهيت الدرس» toggle (writes progress) + pager to the next **published** lesson.

### 6.6 Interactive visual tools

**Shared tool shell** (`l-tool`) for `tree.html`, `explain/*.html`, `maps/*.html`:

```
├── context bar: crumbs · tool title · [legend] [full screen] [Aa]
├── tool stage (full width, min-height 70dvh) ─────────┬─ info panel 340px (≥960) ─┐
│   SVG / canvas / three.js                            │ selected item details      │
│                                                       │ refs, related links        │
├── below stage: "كيف تقرأ هذا الشكل" + text alternative list (always in DOM)        │
```
Below 960 px the info panel becomes a bottom sheet (`<dialog>` non-modal) that rises when an item is selected.

Rules for every tool:
- **Text alternative is mandatory**: a structured list/table of the same data in the DOM (visible below the stage, or in `<details>` titled «عرض نصي»). It is also the no-JS and print fallback.
- Interactive nodes are real `<button>`s or `<a>`s with `aria-label`; arrow keys move between nodes in graph-like tools.
- Heavy libraries (three.js for the tabernacle model) load **on demand**: the page first shows a static SVG poster and a button «حمّل النموذج ثلاثي الأبعاد (٦٠٠ ك.ب)». Never on page load.
- Colours from tokens only; the 3D scene reads CSS variables at init and on theme change.
- Respect `prefers-reduced-motion`: no auto-rotation, no animated camera fly-to.

**`tree.html` (نسل الوعد: from Adam to Christ).** Keep the legacy spine layout: `.s-tree__row { display:grid; grid-template-columns:1fr auto 1fr; }` with the messianic line as a 2.5 px centre line `linear-gradient(to bottom, var(--brand), var(--gold))`. Inline-start column (right) = mothers and wives; inline-end (left) = siblings and other branches. Messianic nodes: 1.5 px `--brand` border, 600 weight. Selected node: band colours (`--band-1` bg, `--band-gold` small text). Era headings (`TREE_ERAS`) are sticky section labels. The info panel shows `PERSON_PROFILES` data: Arabic name, Hebrew/Greek name (`.s-gk`), role, first and key refs, «في نسب المسيح: مت ١: ٢» link.

**`people.html` (deck of character cards).** Grid of flip cards. The flip is a `<button aria-pressed>` that swaps faces; with reduced motion it cross-fades.
- Front: monogram medallion (era colour), name, original name, one-line role, era tag.
- Back: 3–4 sentence summary, key refs, link to tree node and chapters.
Filter chips by era and testament; search box filters by normalised name.

**`glossary.html`.** Sticky Arabic letter bar (ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي) with disabled letters greyed (`aria-disabled`). Entries:
```html
<article class="s-term" id="emmanuel">
  <h2>عِمَّانُوئِيل <span class="s-gk" lang="el" dir="ltr">Ἐμμανουήλ</span> <span class="s-gk" lang="he" dir="rtl">עִמָּנוּ אֵל</span></h2>
  <p>…</p>
  <p class="s-term__refs">إش ٧: ١٤؛ ٨: ٨؛ مت ١: ٢٣</p>
  <p class="s-term__src">المصدر: <cite lang="en" dir="ltr">Easton's Bible Dictionary</cite> (١٨٩٧)</p>
</article>
```
Entry ids are stable ASCII slugs so the inline popovers (§5.5) can link to `glossary.html#emmanuel`.

**`harmony.html` (توافق الأناجيل).** Rows = events (chronological), columns = متى · مرقس · لوقا · يوحنا, right to left in that canonical order.
- ≥ 960 px: 4-column table (`<table>` with `<th scope="col">` and an event `<th scope="row">`), sticky column heads. Empty cells show «لا يذكره» in `--muted`, never blank.
- < 960 px: a segmented control picks **one** gospel as the reading column plus a compact "also in" line listing the others' refs as links.
- Each cell shows the ref and a 1-line summary; expanding a row shows the Van Dyck text of each account side by side (lazy-loaded).

**`maps/*.html`.** SVG base map (flat palette, §1.6) with layers toggled by chips (مدن، طرق، مناطق، مواقع الأحداث). Pins are buttons; the info panel shows the place, its Arabic and Hebrew/Greek names, and the passages. A legend sits at the inline-end bottom corner. Text alternative: a table of places with refs.

**`explain/*.html` (illustrated explainers: plagues, tabernacle, five offerings, Day of Atonement, feasts, camp layout).** A step sequence: numbered steps in a vertical list on mobile and a horizontal stepper (right to left) on desktop, each step pairing a diagram state with a short text and its references. The current step is in the URL (`#step-3`).

**`topics.html` (Westminster topics) and `library.html`.** Same pattern as testament hubs: 33 confession chapters as sections, 45 topic cards; library cards show author, work, era, rights status tag (ملكية عامة / عليه حقوق), and link.

---

<a id="7-qa"></a>
## 7. Accessibility, performance & RTL QA checklist

### 7.1 Measured contrast (WCAG 2.2)

| Pair | Paper | Light | Night | Contrast |
|---|---|---|---|---|
| `--ink` on `--bg` | 16.5 | 17.5 | 15.3 | 21.0 |
| `--ink-2` on `--bg` | 9.4 | 10.4 | 10.0 | 18.3 |
| `--muted` on `--surface-2` | 5.2 | 4.9 | 4.6 | 11.3 |
| `--brand` on `--bg` | 7.7 | 7.9 | 5.8 | 9.1 |
| `--brand` on `--brand-soft` | 7.3 | 7.3 | 5.0 | 7.7 |
| `--gold-ink` on `--gold-soft` | 5.2 | 5.2 | 9.1 | 11.8 |
| agreed fg/bg | 6.9 | 6.9 | 8.9 | 11.7 |
| likely fg/bg | 5.4 | 5.4 | 9.1 | 11.6 |
| debated fg/bg | 8.6 | 8.6 | 7.5 | 10.7 |
| `--band-ink` on band | 15.8 | = | = | 21.0 |

Targets: AA (4.5) for all text in all themes; AAA (7.0) for Scripture text in all themes (ink on surface-2 meets it everywhere: ≥ 12.8); the contrast theme meets AAA for every pair. `--gold` (3.9:1) is only for non-text UI where 3:1 applies.

### 7.2 Keyboard & screen reader

- [ ] Skip link is the first focusable element and becomes visible on focus.
- [ ] One `<h1>` per page; headings never skip levels.
- [ ] Every `role="tablist"`: roving `tabindex`, arrows (RTL-aware), Home/End, `aria-controls` ↔ `aria-labelledby` pairs, panels `tabindex="0"`.
- [ ] Mode switch is `role="radiogroup"` with `aria-checked`; changing mode announces «تم التبديل إلى وضع الدراسة المعمّقة» via the status region.
- [ ] Drawer, search, display popover use `<dialog>.showModal()` (focus trap, `Escape`, inert background). Focus returns to the trigger on close.
- [ ] Glossary popovers: `aria-haspopup="dialog"` on the trigger, focus to the popover heading, `Escape` closes.
- [ ] Filter chips use `aria-pressed`; results count announced politely.
- [ ] Verse numbers are links with labels «الآية ٢١، خيارات»; there is one tab stop per verse, not per word.
- [ ] `lang` on every Greek, Hebrew, and English run, so screen readers switch voices.
- [ ] Touch targets ≥ 44 × 44 on coarse pointers; dense desktop controls ≥ 32 × 32 with 8 px spacing.
- [ ] Focus outline visible in all four themes (`--focus` is gold in dark themes).
- [ ] Nothing relies on hover only (shelf preview also opens on focus and tap).
- [ ] Respect `prefers-reduced-motion`, `prefers-contrast: more`, `forced-colors: active` (tags get `border:1px solid CanvasText`).

### 7.3 Zero-JS and offline resilience

- [ ] All content is in the HTML at build time. JS only hides, filters, and remembers.
- [ ] Tabs and vox panels are rendered **visible** in HTML; the CSS hides inactive ones only under `[data-js]`:
  `[data-js] [role="tabpanel"]:not(.is-active) { display:none; }`. Without JS, the page is a long, well-headed document (the prototype's `hidden` attributes would make five panels unreachable without JS).
- [ ] Without JS, the mode switch, search, drawer, and commit buttons are hidden (`[data-js-only]` → `display:none` unless `[data-js]`).
- [ ] Service worker: precache the shell (core CSS, fonts, icons sprite is inline, `offline.html`); runtime cache-first for chapter and lesson pages visited; stale-while-revalidate for search indexes. Offline navigation to an uncached page shows `offline.html` with links to cached pages (from the cache list).
- [ ] Storage wrapper never throws; the site works in private mode with storage blocked.

### 7.4 Performance budget (mobile, 4G, mid-range Android)

| Metric | Budget |
|---|---|
| LCP | ≤ 2.0 s (hero h1 or first Scripture block) |
| CLS | ≤ 0.05 (fallback font metric overrides, fixed hero heights, no late banners above content) |
| INP | ≤ 150 ms |
| Core CSS | ≤ 28 KB gzipped; per-template CSS ≤ 8 KB |
| JS | ≤ 18 KB gzipped core (`ui.js`); tools load their own module on demand |
| Fonts on first view | ≤ 2 files preloaded (Plex 400, Naskh 400 on reading pages) |
| HTML (chapter, deep) | ≤ 180 KB gzipped; split very long deep chapters by unit only if exceeded |

No Tailwind CDN, no render-blocking third-party scripts, no images in the critical path; inline SVG only.

### 7.5 RTL bug-prevention checklist

- [ ] No physical properties in CSS: `left/right`, `margin-left`, `padding-right`, `border-left`, `text-align:left/right`, `float:left`. Enforced by `stylelint-use-logical` (§8.3). Exception list: `transform` (see below), `background-position` in decorative patterns.
- [ ] `translateX` values are sign-checked for RTL (the drawer enters with `translateX(-100%)` because its edge is the left).
- [ ] Arrows and chevrons follow §4.4; no `scaleX(-1)` flips.
- [ ] Progress bars and meters fill from inline-start: `inset-inline-start:0`.
- [ ] Horizontal scrollers (`.s-rail__nav`, lesson strip, shelf) start at the right; when scrolling programmatically, use `scrollIntoView({inline:'nearest'})` instead of computing `scrollLeft` (its sign differs across engines in RTL).
- [ ] Carousels and steppers: "next" moves leftward.
- [ ] Mixed text isolated: Latin titles in `<cite dir="ltr">`, Greek/Hebrew with `unicode-bidi:isolate`, user-entered text in `<bdi>`.
- [ ] Numerals Arabic-Indic in UI; `toAr()` applied to every count printed by JS (toasts, filter counts).
- [ ] Punctuation `،` `؛` `؟` in Arabic strings; no Latin `?` in Arabic sentences.
- [ ] Icons with inherent direction (forward/back, external link `↗`) checked in each new component.
- [ ] Box-shadow and gradient angles look right mirrored (`135deg` band gradient reads top-right to bottom-left, intended).
- [ ] Form fields: `dir="auto"` on note textareas so an English note aligns left.
- [ ] Screenshots reviewed at 360, 768, 1280 px in all four themes before merge (§8.5).

---

<a id="8-migration"></a>
## 8. Migration plan for `src/build.mjs` & unified CSS

### 8.1 Target file structure

```
src/
  build.mjs                      # orchestrator only: load → validate → render → write → check
  data/                          # unchanged loaders + validators (BOOKS_66, divisions, deep, voices…)
  templates/
    html.mjs                     # `html` tagged template with auto-escape + `raw()`
    shell.mjs                    # <html>…</html> wrapper: head, header, tabbar, drawer, search, sprite
    partials/
      header.mjs  tabbar.mjs  context-bar.mjs  drawer.mjs  search.mjs  footer.mjs  pager.mjs  hero.mjs
    components/
      tag.mjs  btn.mjs  seg.mjs  chips.mjs  reader.mjs  verse-card.mjs  unit.mjs  lex.mjs
      views.mjs  vox.mjs  ot-matrix.mjs  apply.mjs  entity.mjs  shelf.mjs  ch-grid.mjs  lesson.mjs
    pages/
      home.mjs  bible.mjs  testament.mjs  book.mjs  chapter.mjs  overview.mjs  lesson.mjs
      tree.mjs  people.mjs  glossary.mjs  harmony.mjs  map.mjs  explain.mjs  topics.mjs  library.mjs  og.mjs
    icons.mjs                    # path data from §4.4; collects used ids per page
  styles/
    index.css                    # @layer order + @imports (bundled at build)
    00-tokens.css  01-fonts.css  02-base.css  03-layout.css  04-chrome.css
    components/ _tag.css _btn.css _seg.css _chips.css _card.css _reader.css _verse-card.css
                _lex.css _views.css _vox.css _ot.css _apply.css _rail.css _hero.css _pager.css
                _drawer.css _search.css _popover.css _toast.css _entity.css
    pages/      home.css book.css chapter.css overview.css lesson.css tree.css people.css
                glossary.css harmony.css map.css explain.css
    90-utilities.css  99-print.css
    legacy-aliases.css           # temporary, deleted in phase 7
  client/
    store.js  ui.js (tabs, seg, chips, dialogs, toast, copy/share)  search.js  sw.js
scripts/
  check-voices.mjs check-deep.mjs check-links.mjs check-quotes.mjs      # existing
  check-classes.mjs check-dupes.mjs check-tokens.mjs check-copy.mjs     # new
```

`index.css`:
```css
@layer tokens, base, layout, chrome, components, pages, utilities, print;
@import url("00-tokens.css") layer(tokens);
@import url("02-base.css") layer(base);
/* … */
```
The build concatenates and minifies (lightningcss) into `assets/sola.core.[hash].css` (tokens → utilities) plus one `assets/sola.[page].[hash].css` per template. Hashes give long-term caching; the service worker precaches the core file.

### 8.2 Render contract

- Every component is a pure function `(data) => string` using the `html` tag, which escapes by default. Raw HTML is only allowed through `raw()` for pre-validated Scripture markup.
- Validation stays **before** rendering. Rendering functions assume valid data and never silently drop fields; a missing required field throws with the file path.
- Shared decisions live in one place: `pickStudy(ch)` (deep supersedes summary), `groupVoicesByUnit(deep, voices)`, `entityLink(id)` (link or plain chip), `ref(book, ch, v1, v2)` (formatting + Arabic-Indic digits).

### 8.3 Tooling

```jsonc
// .stylelintrc.json
{
  "plugins": ["stylelint-use-logical"],
  "rules": {
    "csstools/use-logical": ["always", { "except": ["transform"] }],
    "color-no-hex": [true, { "severity": "error" }],        // allowed only in 00-tokens.css (override file below)
    "declaration-property-value-disallowed-list": { "letter-spacing": ["/.+/"] },
    "selector-class-pattern": "^(s|l|u|is|has)-[a-z0-9]+(?:-[a-z0-9]+)*(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?$",
    "z-index-value-constraint": null,
    "declaration-property-value-allowed-list": { "z-index": ["/^var\\(--z-/"] }
  },
  "overrides": [{ "files": ["src/styles/00-tokens.css"], "rules": { "color-no-hex": null } }]
}
```
(`letter-spacing` allowed only via a `u-latin-track` utility file excluded from the rule.)

### 8.4 New build checks (added next to the existing four)

| Check | Fails when |
|---|---|
| `check-classes` | Generated HTML uses a class not defined in the new CSS, or any class matching `/^(v[0-9]|h[0-9]|home[0-9])/` (phase 7: error; before: warning with counts) |
| `check-dupes` | The same normalised commentator body or study paragraph appears twice on one page; a summary block appears on a page that has deep data |
| `check-tokens` | A hex colour appears in HTML `style=` attributes (except `--h` numeric vars) or outside `00-tokens.css` |
| `check-copy` | Content contains `—`, Western digits in Arabic sentences, banned fillers, `«` without matching `»`, «» text that is not verified Van Dyck (delegates to `check-quotes`), font sizes < 12 px in CSS |
| `check-deep` (extended) | Units leave a verse uncovered; `lang` on a lex word does not match its script |
| `check-voices` (extended) | Sentence count breaks the `data-rights` limit; copyrighted body lacks a source link |
| `check-a11y` (CI, sampled) | axe-core run on 40 representative pages × 4 themes reports any serious/critical issue |

`npm run check` runs all of them; `npm run build` fails on any error.

### 8.5 Phased rollout (each phase is one or more commits; build + all checks green at every step)

| Phase | Scope | Exit criteria |
|---|---|---|
| **0. Foundation** | Add `styles/` with tokens, fonts (self-hosted), base, layout. Add `legacy-aliases.css` mapping old variables to new tokens: `--bg-canvas:var(--bg); --bg-surface:var(--surface); --ink-1:var(--ink); --ink-3:var(--muted); --crimson:var(--brand); --crimson-bg:var(--brand-soft); --gold-bg:var(--gold-soft); --sage:var(--agreed-fg); --sage-bg:var(--agreed-bg); --amber:var(--likely-fg); --amber-bg:var(--likely-bg); --navy-bg:var(--debated-bg); --font-scripture:var(--f-scripture); --font-ui:var(--f-ui); --font-display:var(--f-display);` Load the new core CSS **after** `v2/v3/v5/home6/home7.css` | No visual regressions beyond colour token corrections; Lighthouse unchanged or better |
| **1. Chrome** | New header, tab bar, context bar, drawer, search dialog, toast, inline icon sprite, `store.js` with key migration, inline head script | One nav per viewport; theme/scale/mode persist site-wide; search parses refs |
| **2. Chapter template** | `chapter.mjs` with rail, tabs, units, vox at unit level, `pickStudy`, print handout | `check-dupes` green on all chapters; no `v*` classes in chapter HTML |
| **3. Book & testament** | `book.mjs` with structure bar, intro drawer, section-grouped grid; `testament.mjs`; `bible.mjs` | Carousel and number scrubber removed |
| **4. Home** | `home.mjs`: hero, continue card, doors, lesson strip, shelf (new genre tokens), tools | Tailwind CDN removed from every page |
| **5. Overview** | `overview.mjs`, `lesson.mjs`, upcoming-lesson rule, infographics from metadata | Zero links to unpublished lessons |
| **6. Tools** | Tool shell; tree, people, glossary, harmony, maps, explainers, topics, library | Every tool has its text alternative |
| **7. Clean-up** | Delete `v2.css`, `v3.css`, `v5.css`, `home6.css`, `home7.css`, `legacy-aliases.css`; flip `check-classes` to error | `check-classes` error-free on all ≈4,000 files |

**Visual regression:** a Playwright script captures 12 representative URLs (home, nt, book/matthew, matthew/1 in each tab, a long OT deep chapter, malachi/2, overview, one lesson, tree, glossary, harmony) × 4 themes × 3 widths (360, 768, 1280) before and after each phase; diffs are reviewed in the PR. Keep branch discipline as in the project plan (`git fetch` + merge before each commit; work on the current working branch, never `main`).

### 8.6 Definition of done for any new page or component

1. Uses only tokens; passes `stylelint`, `check-classes`, `check-tokens`, `check-copy`.
2. Works in all four themes and at `--scale: 1.3` without overlap or clipped tashkeel.
3. Keyboard-complete; axe clean; text alternative for any visual.
4. Readable with JS disabled; prints sensibly.
5. All «» text verified; all numbers Arabic-Indic; no long dash.
6. Christ-centred link present where the content type calls for it.

---

<a id="appendix-a"></a>
## Appendix A: defects found in the prototype (`matthew-1-deep-study.html`)

| # | Defect | Fix in this manual |
|---|---|---|
| 1 | `.vox-panel { margin-block-top:16px }` is not a CSS property (ignored) | `margin-block-start` (§5.7) |
| 2 | Gold text 3.9:1 (`.lex-parse` at 11.5 px, `.v-grid a.key-v`, `.tag.key`, `.badge-ds`) | `--gold-ink` (§2.1) |
| 3 | `--muted` 4.41:1 on `--surface-2` | `#63666F` |
| 4 | `contrast` theme lacks epistemic colours and `--navy`; `light` inherits nothing explicit | Complete token sets (§2.1) |
| 5 | Notes trigger shown in mobile header **and** bottom bar | §4.3 |
| 6 | Pencil icon used for both Apply and Notes | §4.4 |
| 7 | Deep study skips verses ٧–١٥ | Coverage rule (§5.6) |
| 8 | Verse spans clickable by mouse only; copy includes the verse number; verse ٢٣ has no copy | `.s-vn` links + action popover (§5.5) |
| 9 | Tabs lack `aria-controls`, `role="tabpanel"`, arrow-key support | §5.10 |
| 10 | Panels use `hidden` in HTML: unreachable without JS | §7.3 |
| 11 | Glossary popover and drawer: no focus management, no `Escape`, no `aria-modal` | `<dialog>` (§4.7, §5.5) |
| 12 | Theme, scale, and mode are not persisted; mode flashes on load | Inline head script + `store.js` |
| 13 | Switching to DS always jumps to the commentary tab | Keep current tab (§5.10) |
| 14 | Font sizes 10.5–11.5 px for Arabic | 12 px floor |
| 15 | Body bottom padding ignores the iPhone home indicator | `env(safe-area-inset-bottom)` |
| 16 | `lang="el"` on the Arabic word «صفة» | `lang` must match script |
| 17 | Long dash in `<title>` and headings | Banned (§0, §1.5) |
| 18 | Matthew Henry quoted in «» in an application card | Paraphrase + attribution (§5.9) |
| 19 | Western-digit years `(1816–1900)` | Arabic-Indic |
| 20 | Colloquial labels ("الشغل"، "الموبايل والسوشيال") | MSA (§5.3) |
| 21 | No `@media print` despite a print button | §5.17 |
| 22 | Search pill only shows a toast | §4.6 |
| 23 | Verse grid lists 14 of 25 verses | Full scrubber (§5.10) |
| 24 | Greek in Georgia/Times: incomplete polytonic coverage | Noto Serif (§3.1) |
| 25 | No skip link; `<main>` lacks an id target | §4.2 |

<a id="appendix-b"></a>
## Appendix B: legacy → canonical class map

| Prototype / legacy | Canonical |
|---|---|
| `.site-top`, `.top-header` | `.s-header` |
| `.desk-nav`, `.nav-tab` | `.s-nav a` |
| `.mob-nav`, `.mobile-bottom-nav`, `.mob-tab` | `.s-tabbar a` |
| `.chapter-bar` | `.s-context` |
| `.crumbs` | `.s-crumbs` |
| `.mode-switch`, `.mode-pill` | `.s-seg` |
| `.sz-btn`, `.swatch` | `.s-display__size`, `.s-display__swatch` (inside the display popover) |
| `.ch-hero`, `.hero-kv` | `.s-hero`, `.s-kv` |
| `.workspace`, `.workspace-grid` | `.l-workspace` |
| `.study-rail`, `.rail-card`, `.rail-btn`, `.study-tab` | `.s-rail`, `.s-rail__card`, `[role=tab]` in `.s-rail__nav` |
| `.v-grid` | `.s-vgrid` |
| `.panel-head` | `.s-panel-head` |
| `.unit-block`, `.unit-header`, `.unit-range` | `.s-unit`, `.s-unit__head`, `.s-unit__range` |
| `.verse-card`, `.vc-top`, `.vc-ref`, `.vc-scripture`, `.vc-notes` | `.s-verse-card`, `__top`, `__ref`, `.s-scripture`, `.s-notes` |
| `.lex-grid`, `.lex-card`, `.lex-*` | `.s-lex-grid`, `.s-lex`, `.s-lex__*` |
| `.views-split`, `.views-cols` | `.s-views`, `.s-views__cols` |
| `.vox-panel`, `.vox-*` | `.s-vox`, `.s-vox__*` |
| `.full-reader`, `.scr-flow`, `.scr-v`, `.scr-vn`, `.verse-span`, `.verse-num`, `.peri-title` | `.s-reader`, `.s-flow`, `.s-verse`, `.s-vn`, `.s-reader__pericope` |
| `.gw`, `.gloss-word` | `.s-gloss` |
| `.gk`, `.gk-tag` | `.s-gk` |
| `.tag.*`, `.badge-*`, `.rtag`, `.badge-reformed` | `.s-tag--agreed|likely|debated|key|reformed` |
| `.ot-grid`, `.ot-row`, `.ot-col` | `.s-ot`, `.s-ot__row`, `.s-ot__col` |
| `.arena-bar`, `.app-grid`, `.app-card`, `.app-step`, `.commit-btn` | `.s-chips`, `.s-apply__grid`, `.s-app-card`, `__step`, `.s-btn--primary[data-commit]` |
| `.ch-pager` | `.s-pager` |
| `.popover` | `.s-pop` |
| `.drawer-backdrop`, `.drawer` | `dialog.s-drawer` |
| `.toast` | `.s-toast` |
| `.ed-card`, `.ed-card-hover` | `.s-card`, `.s-card--link` |
| `.shelf-wrap`, `.book-spine` | `.s-shelf`, `.s-spine` |
| `.tree-row`, `.tree-node`, `.tree-spine-line` | `.s-tree__row`, `.s-tree__node`, `.s-tree__spine` |
| `.reader-surface[data-rtheme]` | removed (page-level `data-theme`) |
| `.app-view`, `switchView()` single-page views | removed (one static page per view) |
| Tailwind utilities (`text-[#17191E]`, `rounded-xl`, …) | component classes; no utility soup |
