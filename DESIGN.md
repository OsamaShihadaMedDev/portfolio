---
name: Osama Shihada · Portfolio
description: A candidate's profile, case study and CV set as a sober humanitarian report document.
colors:
  paper: "#fbfbf9"
  sheet: "#ffffff"
  rule: "#cfd7df"
  rule-strong: "#14263a"
  ink: "#13202d"
  ink-2: "#3b4957"
  ink-3: "#56636f"
  navy: "#14263a"
  navy-2: "#1e3550"
  on-navy: "#ffffff"
  on-navy-2: "#b9c8d8"
  blue: "#1d5c9e"
  blue-wash: "#e8f0f8"
  mark: "#f1ede0"
typography:
  display:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "clamp(3rem, 7vw, 5.6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 66"
    fontFeature: "'tnum'"
  display-page:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.3rem, 5.2vw, 4.2rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 70"
    fontFeature: "'tnum'"
  headline:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.75rem, 3.4vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 78"
    fontFeature: "'tnum'"
  headline-prose:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.5rem, 2.8vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 78"
    fontFeature: "'tnum'"
  title:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.35rem, 2.4vw, 1.7rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 78"
    fontFeature: "'tnum'"
  title-group:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.05
    fontVariation: "'wdth' 85"
    fontFeature: "'tnum'"
  role:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "clamp(1.1rem, 2vw, 1.3rem)"
    fontWeight: 600
    lineHeight: 1.3
    fontVariation: "'wdth' 85"
    fontFeature: "'tnum'"
  figure:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    lineHeight: 1.1
    fontVariation: "'wdth' 75"
    fontFeature: "'tnum'"
  lead:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "1.12rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
    fontFeature: "'tnum'"
  body:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
    fontFeature: "'tnum'"
  label:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "0.88rem"
    fontWeight: 600
    lineHeight: 1.3
    fontVariation: "'wdth' 85"
    fontFeature: "'tnum'"
  frame:
    fontFamily: "'Archivo Variable', 'Archivo', 'Arial Narrow', sans-serif"
    fontSize: "0.82rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 85"
    fontFeature: "'tnum'"
rounded:
  none: "0px"
spacing:
  wrap: "76rem"
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  section: "clamp(3rem, 7vw, 5rem)"
  date-column: "11rem"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.15rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.on-navy}"
  button-ghost:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.15rem"
    height: "2.75rem"
  button-ghost-hover:
    backgroundColor: "{colors.blue-wash}"
    textColor: "{colors.navy}"
  button-on-dark:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.15rem"
    height: "2.75rem"
  button-on-dark-hover:
    backgroundColor: "{colors.blue-wash}"
    textColor: "{colors.navy}"
  header-sheet:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.none}"
    padding: "clamp(1.4rem, 3vw, 2.4rem)"
  feature-row:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.none}"
    padding: "1.5rem 1.75rem"
  topbar:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy-2}"
    typography: "{typography.label}"
  closing-band:
    backgroundColor: "{colors.navy-2}"
    textColor: "{colors.on-navy}"
    typography: "{typography.headline}"
  footer:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy-2}"
---

# Design System: Osama Shihada · Portfolio

## Overview

**Creative North Star: "The Report Profile"**

The site reads like the front pages of a humanitarian agency report written about one person: a navy masthead, a white header sheet with the name set large and condensed, a ruled fact list, then a linear document of ruled rows. It is meant to be read in a minute and printed without loss. The materials are a report's: warm-neutral paper, report-navy ink and bands, 1px hairline rules, one working blue. Nothing is decorative; the one figure on the home page is a real number with its date.

Density is that of a working document, not a brochure. Type is one variable grotesque whose width axis does the work a second family would do elsewhere: condensed for the name, headings, dates and labels, full width for prose. White sheets with 1px rules appear only where content needs a frame (header sheet, featured case study, case-study glance and figure, CV); everything else sits directly on the paper as ruled rows. Depth is drawn with rules, never cast. The system refuses dashboards, progress charts, skill chips, project-card grids and the photo-hero portfolio.

**Key Characteristics:**
- Plain paper ground; white sheets with 1px rules only where content needs a frame, the primary ones topped by a 6px navy band.
- One family (Archivo, width axis 66–100%), tabular numerals everywhere, no monospace.
- One working blue: links, focus, role line, group titles, primary-button hover.
- Linear document flow: header sheet, featured case study, grouped experience with a date column, ruled skills, two-column education, navy closing band.
- Square corners, no shadows, no side stripes; every real figure carries its date or frame.

## Colors

A cool, near-monochrome report palette: navy ink on warm-neutral paper with one working blue.

### Primary
- **Report Navy** (navy): top bar, footer, the 6px band on primary sheets, headings, primary buttons, the 2px strong rule under fact lists, group titles and table heads, and the case-study funnel bars. **Navy Deep Band** (navy-2) is the closing contact band and the nav hover underline.
- **Working Blue** (blue): links, focus outlines, hover fill of the primary button, the role line under the name, the case-study subtitle, Experience and Education group titles, and the hovered featured-row title. Its pale **Blue Wash** (blue-wash) is the ghost and on-dark button hover fill.

### Neutral
- **Paper** (paper): page ground. Plain; no ruled grid.
- **Sheet White** (sheet): panels laid on the paper.
- **Mark** (mark): a warm neutral wash used only behind "was" cells and passages in work-sample exhibits. It is a tint of the paper, not a new hue.
- **Hairline Rule** (rule): 1px borders of sheets, row dividers, table rows, the featured row's reading divider.
- **Strong Rule** (rule-strong): the 2px navy rule that opens a list or table.
- **Ink** (ink), **Ink 2** (ink-2), **Ink 3** (ink-3): body text; secondary text (intro, organisations, bullet points, skill items); dates, frames and field names.
- **On-Navy** (on-navy) and **On-Navy Muted** (on-navy-2): text on the top bar, closing band and footer.

### Named Rules
**The One Blue Rule.** Blue is the only accent. It marks interaction and a small set of fixed wayfinding lines (role line, subtitle, group titles); it never fills a surface larger than a button.

**The Navy Ink Rule.** Headings, bands and figures are navy, not black; body is ink. No other hue enters the palette.

## Typography

**Display Font:** Archivo Variable (with Archivo, Arial Narrow, sans-serif)
**Body Font:** the same family at 100% width
**Label/Mono Font:** none; labels are Archivo condensed, numerals are tabular

**Character:** One sturdy grotesque played across its width axis, condensed and heavy for the name and headings, open and plain for prose. It reads like a printed report, not a terminal.

### Hierarchy
The ramp below is the set of sizes actually used across the three pages.
- **Display** (800, clamp(3rem, 7vw, 5.6rem), 0.9, width 66%): the name in the home header sheet only. The CV sets the name at a fixed 2.6rem, width 68%.
- **Display Page** (800, clamp(2.3rem, 5.2vw, 4.2rem), 0.95, width 70%, max 22ch): inner page titles (case study).
- **Headline** (700, clamp(1.75rem, 3.4vw, 2.5rem), 1.05, width 78%, max 30ch): home section titles. The closing band question uses the same register at clamp(1.6rem, 3.4vw, 2.4rem), max 24ch.
- **Headline Prose** (700, clamp(1.5rem, 2.8vw, 2rem), width 78%): case-study section heads; prose h3 at 1.25rem.
- **Title** (700, clamp(1.35rem, 2.4vw, 1.7rem), width 78%, max 34ch): the featured case-study title; the limits box head at 1.4rem.
- **Title Group** (700, 1.2rem, width 85%): blue group titles (Clinical and humanitarian, Research…) and the figure caption title (navy, width 78%); entry roles at 1.18rem, width 85%.
- **Role** (600, clamp(1.1rem, 2vw, 1.3rem), width 85%, blue): the role line under the name; the case-study subtitle at 1.2rem, 550, width 88%.
- **Figure** (700, 1.7rem, 1.1, width 75%, navy): the featured reading ("31 of 156"); funnel counts at 1.35rem.
- **Lead** (400, 1.12rem, ink-2, max 56ch): the home intro.
- **Body** (400, 1.0625rem, 1.6, width 100%): prose at 62–70ch; tables at 0.98rem; footer at 0.95rem. The CV sheet sets body at 0.93rem / 1.42 (9.4pt in print), entry heads 0.96rem, section heads 1rem at 750.
- **Label** (600, 0.88rem, width 85%): nav (0.98rem), buttons (1rem, 650), brand role, table heads and dates (0.85rem), small links (0.92rem). Sentence case, tracking no more than 0.01em.
- **Frame** (400, 0.82rem, width 85%, ink-3): the date line under a figure; fact-list field names share the size at 600 (0.8rem in the case-study glance).

### Named Rules
**The One Family Rule.** Archivo only, with tabular numerals site-wide. Hierarchy comes from width, weight and size. No monospace, no second family, no system display face. One exception: Archivo has no Arabic glyphs, so Arabic text (the bilingual letter sample) falls back to a system Arabic face (Noto Naskh Arabic, Segoe UI, Tahoma).

**The Standard Headings Rule (from 2026-12-11).** Every section heading uses the plain word a recruiter or CV parser expects: Summary, Skills, Selected work, Experience, Education, Certifications, Languages, Contact. Experience groups on the CV end in "experience". No creative section names.

**The Frame Rule.** Every real figure carries its frame (snapshot date, window, n) in the frame style beside or under it. A number without a date does not ship.

## Layout

Content sits in a 76rem wrap with a fluid gutter. The home page (redesigned 2026-12-11 for recruiter and ATS scanning) is the header sheet followed by standard sections. The header sheet is a 1.55fr : 1fr split: name, blue role line, a plain-text contact line (location · email · LinkedIn) and three buttons (Open CV, CV as Word file, Email me) on the left; optional photo and a ruled fact list (Degree, Based in, Languages, Availability) on the right. Every section after it uses the **margin-head layout**: a 2px navy rule across the wrap, the section heading in a 13rem left column (sticky under the top bar on desktop), the content beside it. In order: Summary (intro plus a "Looking for" line); Skills (area in a 12rem column beside a list, each skill with a proof link to the sample or case-study section that shows it, right-aligned); Selected work (the featured case-study row, then the work-samples list beside the before/after peek); Experience (blue group titles, a 9.5rem date column beside role, organisation and bullets); Education; Certifications; Languages; then the navy Contact band and footer. Under 860px the margin heads stack above their content.

The case study is a 70%-width title, a blue subtitle, a four-cell glance sheet, then a 12rem sticky contents rail beside a 68ch prose column. The CV is a single 210mm white sheet.

Responsive: the header sheet and featured row stack under 900px (the reading's divider turns horizontal and the arrow box drops) and the education columns stack; date columns stack above their entries under 640px. The top bar stops being sticky and wraps its nav under 760px; the footer stacks under 820px. On the case study the glance goes 2-up and the contents rail hides under 960px, 1-up under 560px; the CV head and columns stack under 720px.

Print: global print is 10pt on white with 14mm margins; nav, footer, buttons and contents rail drop (no-print), sheet borders drop, links print as ink. The CV prints on A4 at 9.4pt (currently two pages), its navy head rule printed with exact colour. Print forces letter-spacing 0, word-spacing 0.06em and no kerning so PDF text keeps real word spaces.

## Elevation & Depth

Flat. There are no shadows anywhere. Depth is layers of paper: plain ground, white sheet on it, a 6px navy band on top of primary sheets, and 1px / 2px rules inside. The only inset box-shadow is the nav's 3px underline, a drawn line, not elevation.

### Named Rules
**The Drawn-Not-Cast Rule.** If it needs separation, rule it. A blur radius never appears.

## Shapes

Square corners throughout (0px): buttons, sheets, the arrow box, the photo frame, table cells. Borders are 1px hairlines; lists and tables open with a 2px navy rule; primary sheets carry a 6px navy top band (home header sheet, case-study glance, limits box); the CV head closes with a 4px navy rule. Buttons and the arrow box use a 1.5px navy border.

## Components

### Buttons
Square, ruled, navy: a form's submit button.
- **Shape:** square (0px), 1.5px navy border, min height 2.75rem, padding 0.55rem 1.15rem, Label style at 1rem, 650, width 85%. An inline 16px arrow or print glyph may lead or trail, drawn as SVG.
- **Primary:** navy fill, white label. Hover fills blue, border follows.
- **Ghost:** white fill, navy label and border. Hover fills blue-wash.
- **On dark (closing band):** white fill with navy label, hover blue-wash; the ghost variant is a pale-blue outline (#8fa9c4) with white label, hover navy fill and white border.
- **Focus:** global 2px blue outline at 3px offset. Colour transitions 0.18s cubic-bezier(0.2, 0.7, 0.2, 1).

### Header sheet
White sheet, 1px rule, 6px navy top band, padding clamp(1.4rem, 3vw, 2.4rem). Holds the name, blue role line, intro, three buttons, and on the right the photo (when present) above a ruled fact list: 2px navy rule on top, 1px rules between, field name in frame size at 600 ink-3, value at 600 ink.

### Featured case-study row (signature)
One white sheet with a 1px rule that is itself the link: title, one-line summary, and a reading column holding one framed figure (count in Figure style, words in ink-2, snapshot date in Frame style), closed by a 3rem square navy-ruled arrow box. Hover: border turns navy, title turns blue, arrow box fills navy. Never a card grid; there is one featured row.

### Ruled rows (experience, skills, education)
Entries sit on the paper, not in cards: a 2px navy rule under the group title, a 1px rule under each row, the date in the 11rem column in condensed 600 ink-3. Bullets in ink-2, max 70ch.

### Data table and funnel figure
Tables: Label-style heads over a 2px navy rule, 1px rule between rows, numbers right-aligned in tabular figures; wide tables scroll inside their container. The funnel figure is a white sheet whose caption pairs a navy title with its frame line over a 2px navy rule; each row has a label, a navy bar on a pale track, the count, the percentage and a note. The bars grow once on load (scaleX, 0.9s cubic-bezier(0.16, 1, 0.3, 1), staggered 120ms per row).

### Motion (2026-12-11)
CSS only, no script, all of it decorative to reading: with motion reduced or unsupported, everything is simply there. **Drawn, not cast:** the home header's 6px navy band draws across the sheet once on load (scaleX from the left, 0.75s, ease-out-expo), then the fact-list rules draw one after another (90ms apart). Each section's opening 2px rule draws as the section scrolls into view, and in work-sample exhibits each "now" correction washes in as its row arrives (both scroll-driven via `animation-timeline: view()`, behind `@supports`). Arrows lean 3px the way they point on hover and focus; download icons dip 2px. Moving between pages, the navy top bar holds still and the page underneath cross-fades in 220ms (cross-document view transitions). `prefers-reduced-motion: reduce` turns all of it off, including the page cross-fade.

### Favicon and preview card
The favicon is a report masthead in miniature: a navy square, a white band, two white rules and a short blue rule (`public/favicon.svg`, with ICO, Apple touch and manifest sizes rendered from it). The link-preview card (`public/og.png`, 1200×630) is a white sheet with the 12px navy band, the name in condensed Archivo, the blue role line and a ruled footer with location, languages, availability and address. Both are made by `scripts/make-icons.mjs`.

### Work-sample exhibit (work samples page, home snippet)
Each sample opens with a 2px navy rule, then a title and one-sentence task beside a ruled two-row fact list (Tool, How it was made). The exhibit is a white sheet with the funnel figure's caption (navy title, frame line, 2px navy rule) holding a before and after pair: two columns, each under a blue side label, as compact tables (0.9rem, fixed 2.3rem rows so the two sides stay level), file-name lists, or an email or letter set on paper-coloured blocks. Under 960px the pair stacks. Two marks carry the comparison and nothing else on the site uses them: **was** (mark, a warm neutral wash, with a dotted ink-3 underline) for what was wrong in the input, and **now** (blue-wash, navy, weight 650) for what was corrected. Both differ in more than colour, and a legend line under the exhibit names them. Rows taken out are stated in words in the after table. Below the exhibit: a "What I did" list at 72ch, an optional note on AI assistance behind a 1px rule, an optional real screenshot in a 1px frame (it keeps a readable width and scrolls sideways on phones), and the download list as ruled rows. Samples sit in ruled sequence down the page; there is no card grid. The home page shows a ruled list of the first four samples beside one small exhibit of three real corrected cells.

### Navigation
Navy top bar, sticky on desktop: the name in condensed bold 1.15rem plus the role in on-navy-muted, and four links (Profile · Case study · Work samples · CV) in Label style on-navy-muted. The CV page offers three outputs of the same record: print or save as PDF, a Word file (`/Osama-Shihada-CV.docx`) and plain text to paste (`/Osama-Shihada-CV.txt`), both generated at build time from `profile.ts` by `src/lib/cv.ts`. Hover turns white with a 3px navy-2 underline; the current page is white with a 3px light-blue underline. No icons. The case study adds a contents rail: ink-2 links on a 1px left rule, blue on hover.

### Closing band and footer
The home page ends with a navy-2 band: the hiring question in Headline style, white, beside on-dark buttons. Below it on every page, a navy footer in three columns (identity, links, updated date and data note).

### Photo
Rendered only when a photo file exists in the project assets: 8rem × 10rem, cover-cropped, framed by a 1px rule. With no file there is no slot and no placeholder.

### Dev-only TODO note
Notes about missing content render only in the dev server and are stripped from the build. They are not part of the visual system and never ship.

## Do's and Don'ts

### Do:
- **Do** keep the ground plain paper and put framed content on white sheets with 1px rules; give primary sheets a 6px navy band.
- **Do** lay lists out as ruled rows on the paper, opened by a 2px navy rule, with dates in a condensed ink-3 column.
- **Do** give every real figure its frame (snapshot date, window, n) in the frame style.
- **Do** set the name and headings in condensed Archivo (66–85% width) and body at 100%, with tabular numerals.
- **Do** keep blue to links, focus, hover and the fixed wayfinding lines (role line, subtitle, group titles).
- **Do** keep print legible: letter-spacing 0 and word spacing kept so PDF text stays searchable.

### Don't:
- **Don't** add a page-wide grid, progress charts, dashboards, status marks or skill chips.
- **Don't** round corners, cast shadows, or add side-stripe accent borders to cards or callouts.
- **Don't** put kickers or eyebrow labels above headings.
- **Don't** use monospace, a second family, or system display faces.
- **Don't** ship placeholder photos or empty slots; the photo appears only when the file exists.
- **Don't** ship dev-only TODO notes to production.
