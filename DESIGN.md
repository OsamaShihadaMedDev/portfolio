---
name: Osama Shihada · Portfolio
description: A researcher's card file in blue ink; pale blue ruled paper, serif headings on a navy line, details pulled out like cards.
colors:
  paper: "oklch(98% 0.008 240)"
  paper-deep: "oklch(93.5% 0.02 242)"
  sheet: "oklch(99.6% 0.003 240)"
  track: "oklch(95.2% 0.012 242)"
  blue-rule: "oklch(85% 0.04 245)"
  blue-rule-soft: "oklch(90% 0.03 245)"
  blue-rule-strong: "oklch(55% 0.08 255)"
  heading-ink: "oklch(23% 0.07 262)"
  ink: "oklch(28% 0.05 262)"
  ink-2: "oklch(37% 0.04 262)"
  pencil: "oklch(46% 0.03 260)"
  navy-line: "oklch(42% 0.13 262)"
  tab-blue: "oklch(87.5% 0.04 240)"
  tab-edge: "oklch(70% 0.06 245)"
  tab-ink: "oklch(29% 0.07 260)"
  action-navy: "oklch(29% 0.1 262)"
  action-hover: "oklch(37% 0.11 262)"
  ochre: "oklch(62% 0.1 72)"
  ochre-ink: "oklch(44% 0.08 66)"
  was-bg: "oklch(94% 0.03 35)"
  highlighter: "oklch(91% 0.13 98)"
  night-paper: "oklch(19.5% 0.025 258)"
  night-ink: "oklch(91% 0.012 240)"
  night-line: "oklch(74% 0.1 252)"
  night-tab: "oklch(32% 0.045 252)"
typography:
  display:
    fontFamily: "'Young Serif', Georgia, serif"
    fontSize: "clamp(2.3rem, 5.6vw, 3.7rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0"
  headline:
    fontFamily: "'Young Serif', Georgia, serif"
    fontSize: "clamp(1.9rem, 4vw, 2.9rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "0"
  title:
    fontFamily: "'Young Serif', Georgia, serif"
    fontSize: "clamp(1.25rem, 2.3vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0"
  body:
    fontFamily: "'Literata Variable', Literata, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "'Literata Variable', Literata, Georgia, serif"
    fontSize: "0.74rem"
    fontWeight: 650
    lineHeight: 1.4
    letterSpacing: "0.06em"
  note:
    fontFamily: "'Just Another Hand', 'Segoe Print', cursive"
    fontSize: "1.65rem"
    fontWeight: 400
    lineHeight: 1.05
rounded:
  none: "0"
  tab: "0.3rem"
spacing:
  ruled-line: "1.75rem"
  wrap: "72rem"
  gutter: "clamp(1.1rem, 4.5vw, 2.5rem)"
  section: "clamp(2.5rem, 6vw, 4.25rem)"
  heading-column: "14rem"
components:
  button-primary:
    backgroundColor: "{colors.action-navy}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.15rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.heading-ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.15rem"
    height: "2.75rem"
  file-tab:
    backgroundColor: "{colors.tab-blue}"
    textColor: "{colors.tab-ink}"
    rounded: "{rounded.tab}"
    padding: "0.55rem 1rem 0.5rem"
  file-tab-current:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.heading-ink}"
  fold-toggle:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.heading-ink}"
    rounded: "{rounded.none}"
    size: "1.75rem"
  fold-toggle-open:
    backgroundColor: "{colors.heading-ink}"
    textColor: "{colors.paper}"
---

# Design System: Osama Shihada · Portfolio

## Overview

**Creative North Star: "The Research Card File"**

Osama's record, kept the way a researcher keeps one and written in blue ink. The whole site is pale blue ruled paper with a faint grain. Every section begins on a navy heading line, like the top of a fresh index card. The menu is a row of pale blue divider tabs, and the open tab is the card itself. Headings and figures are set in a sturdy old-style serif; reading text and labels are set in a book face, and prose sits on blue rules; short filing notes are pencilled in the margin. Details stay filed behind their heading and slide up like a card pulled from the box.

The visitor is an NGO or UN recruiter, then a hiring manager, often on a phone. The first screen answers who, for what role and where the proof is; everything longer opens on click and prints open. The look replaced the sober report look on 2026-12-17, when the owner asked for "something more grounded like writing on paper background for the whole thing", neither a medical chart nor a developer portfolio. It rejects the stock clinic site, the developer console, cream-and-serif "warm" defaults, and any red cross or red crescent imagery.

**Key Characteristics:**
- Pale blue letter paper with grain, never cream; navy ink; at night, the same letter on a navy desk.
- Young Serif for headings, figures, tabs and buttons; Literata for reading and labels; a pencil hand only for short notes. No typewriter or monospace face: the owner found it too technical.
- Light blue rules under prose and between rows; one navy line under every heading.
- Pale blue file tabs for the menu; a paper clip and a photo print on the profile.
- Motion is the ink and paper being handled: lines drawn in, notes written, the print laid down. Under reduced motion the page arrives finished.

## Colors

Blue ink on pale blue paper: one hue family, with ochre for the second data series and yellow for corrections. Each colour is defined for day and night; print uses the day values. Chosen by the owner on 2026-12-17 from four palettes ("Blue ink letter").

### Primary
- **Navy Line** (oklch(42% 0.13 262)): the line under every heading (section rule, page title, the name), the open tab's underline, focus rings and the link hover underline. Night: oklch(74% 0.1 252).
- **Action Navy** (oklch(29% 0.1 262)): buttons and links; hover oklch(37% 0.11 262).

### Secondary
- **Blue Rule** (oklch(85% 0.04 245)) and **Soft Blue Rule** (oklch(90% 0.03 245)): the paper's ruling, under prose lines and between rows. **Strong Blue Rule** (oklch(55% 0.08 255)) outlines buttons and toggles and underlines links.
- **Tab Blue** (oklch(87.5% 0.04 240)) with **Tab Edge** (oklch(70% 0.06 245)): the file tabs and the header and footer edges. **Ochre** (oklch(62% 0.1 72)) is the second data series and the AI-assisted mark.

### Tertiary
- **Highlighter** (oklch(91% 0.13 98)): behind corrected values and selected text only. **Correction Rose** (oklch(94% 0.03 35)) with a dotted underline marks values as received.

### Neutral
- **Paper** (oklch(98% 0.008 240)) with a grain texture; **Paper Deep** for the header and footer strip; **Sheet** for figure frames and the photo print.
- **Heading Ink**, **Ink**, **Ink 2** are navy-tinted; **Pencil** (oklch(46% 0.03 260)) for labels, notes and secondary text (at least 4.5:1 on paper).

### Named Rules
**The One Meaning Rule.** Light blue is ruling, navy is ink and starts a heading, pencil grey is a note, ochre is the second series, yellow is a correction. A new element takes ink unless it is one of those.
**The Highlighter Rule.** Yellow appears only behind corrected data and selected text.

## Typography

**Display Font:** Young Serif (with Georgia)
**Body Font:** Literata Variable (with Georgia)
**Label/Mono Font:** Literata semibold uppercase for labels; notes in Just Another Hand

**Character:** A written record card: a warm, sturdy old-style serif for anything you scan (names, headings, figures, tabs, buttons), a book face for anything you read, and a quick pencil hand for a few filing notes. Young Serif has one weight; weight synthesis is off so it is never faked bold. Noto Naskh Arabic sets all Arabic: the letter and the survey form in the samples, and the Arabic page, where it follows Literata and Young Serif in the font lists so Latin words keep the site faces. Arabic never gets letter spacing, which would break the joins.

### Hierarchy
- **Display** (400, clamp(2.3rem, 5.6vw, 3.7rem), 1.05): the name, on a navy line.
- **Headline** (400, clamp(1.9rem, 4vw, 2.9rem), 1.12): inner page titles, on a navy line.
- **Title** (400, 1.25 to 1.6rem, 1.2): section heads, directory rows and sample titles.
- **Body** (400, 1.0625rem, 1.65; 1.75rem on ruled text): prose at most 68ch.
- **Label** (Literata 650, 0.74rem, uppercase, 0.06em): field names, group titles, table heads.
- **Note** (400, 1.65rem, rotated about 2 degrees): pencil notes, a few words each.

### Named Rules
**The Ruled Line Rule.** Ruled text sets its line height to the rule spacing, and each rule is lifted to sit just under the baseline. Paragraph gaps are a whole blank ruled line.

## Layout

A 72rem column with a fluid gutter. Sections open with a navy line across the text column, then a 14rem heading column beside the content; below 860px the heading stacks. The profile opens on the name and lead on rules beside a clipped photo print, then four facts on blue-ruled rows. The logo board is a ruled grid; the directory, timeline and folds are ruled rows. On phones the tabs scroll sideways and the photo sits beside the name.

## Elevation & Depth

Flat paper. The only depth is physical: the paper clip's small shadow, the current tab's slight lift, and the tilted photo print. Everything else is rules and the grain.

### Named Rules
**The Desk Rule.** Only objects that would cast a shadow on a real desk (a clip, a lifted tab) get one. Panels never float.

## Shapes

Square corners everywhere except the file tabs (0.3rem on top) and the round grip of the before/after wipe. Lines are 1px blue rules and 1.5px navy heading lines. The plus/minus toggle is a 1.75rem square.

## Components

### Buttons
- **Shape:** square (0), min height 2.75rem, label in the heading serif.
- **Primary:** navy field, paper text; hover lightens the navy.
- **Ghost:** paper field with a strong blue rule border; hover turns the border to ink.
- **Pressed:** the button sinks 1px over 0.12s; a primary returns to full navy, a ghost takes a pale blue fill. The theme switch and the fold toggle sink the same way.
- **Hover is for a mouse only:** every hover style sits inside `@media (hover: hover) and (pointer: fine)`, because a tap on a phone leaves :hover stuck on. Touch gets the pressed state instead, and taps never flash grey.
- **Focus:** 2px navy outline, 3px offset.
- **Text link with arrow:** heading serif; the arrow moves 3px on hover.

### File tabs (signature)
Pale blue tabs with rounded top corners sit on the header's edge. Inactive tabs sit 0.2rem low and rise on hover (on a phone, while pressed). The current tab is paper, joins the page below and carries a navy underline. On phones the row scrolls sideways.

### Folds (signature)
A heading row with one line and a square plus toggle. Open, the toggle fills with navy and the plus becomes a minus; the body slides up 0.6rem and fades in over 0.3s, like a card pulled from the box. Links into a closed fold open it first; every fold prints open.

### Ruled text
Prose in folds, the lead, "Why data" and the reference quotes sit on soft blue rules.

### Facts and figures
Small uppercase labels over values on blue-ruled rows; figures in the heading serif in fixed columns.

### Logo board
A ruled grid of organisation logos in their own colours, printed onto the paper (multiply blend); at night the board stays a light card.

### Programme strip
At the top of the work samples page, five stages of a clinic programme (collect, register and clean, count and report, listen and respond, run the office) side by side, joined by small navy arrowheads; each stage lists its samples as links. Three columns under 960px, one under 600px. A stage with no sample on the build drops out.

### Form and log tables
The survey questions, the fix log and the feedback log are plain ruled tables: Arabic in its own column, set right to left; a form group is a quiet full-width row; logic is written in words, not code. A sensitive feedback row carries a small navy uppercase label and a navy rule beneath it, never red.

### Single sheets
The CV and the one-page summary are white A4 sheets on screen as in print, with a navy rule under the name. The one-page summary carries a QR code (navy on white, about 27mm) to the work samples; it must print on exactly one page, and scripts/make-pdfs.mjs checks that.

### Navigation
Wordmark with the Health Icons medical-records mark (paper glyph on an ink square), the five file tabs, and a square theme toggle. Beside the theme switch, a language key of the same height names the other language ("العربية" on English pages, "English" on the Arabic page). The role pages and the one-page summary are reached by link only, never by a tab.

### Right to left
The Arabic page sets dir="rtl" on the page: the tabs, columns and lists mirror, heading lines start at the right edge, and anything that sits off to one side is placed with inline-start and inline-end, never left and right. Space off the left of a right-to-left page becomes scrollable, so hidden things move up, not sideways.

### Motion
Everything moves as ink or paper would, and only once. Text never moves. Without JavaScript, under reduced motion and in print, every line, note and photo is simply there.

1. **Ink lines** (the navy line under each heading, above each section and tool, and under the filter) draw left to right in 0.8s ease-out the first time they scroll into view, once per page per visit (sessionStorage). The class `ink-rule` (`rule-foot` for a line at the bottom) opts an element in; `--ink-delay` staggers it.
2. **Pencil notes** write themselves in left to right (a 0.9s clip) after their line is drawn.
3. **Photo print** on the profile is laid down on the first view (0.7s, straightening from a slight tilt), then the paper clip goes on (0.35s).
4. **Photo lift**: under a mouse the print straightens a little and casts a shadow (0.4s). Not on touch.
5. **Page turn**: moving between pages crossfades (0.22s), and the open tab's underline slides to the new tab (0.32s). Off under reduced motion.
6. **Theme toggle**: sun and moon swap with a turn and fade (0.24s).
7. **Folds** slide up and fade in (0.3s ease-out, inside the 300ms a UI motion gets), and close the same way.
8. **Arrows** lean the way they point; tabs rise on hover.
9. **Wipe** between raw and cleaned data, driven by the reader.
10. **Dashboard** bars grow and figures count up once when opened.

## Do's and Don'ts

### Do:
- **Do** open every page on headings, figures and one line each; file long text in folds.
- **Do** keep ruled text on its rules: line height equals the rule spacing.
- **Do** keep pencil notes short, factual and in the third person.
- **Do** define every colour for day and night and check contrast in both.
- **Do** keep the CV a white sheet that prints on two A4 pages.

### Don't:
- **Don't** use cream or parchment grounds, rounded panels, pill chips, gradients or glass.
- **Don't** bring back red or a second accent hue; navy and its blues carry the page.
- **Don't** set body text in the heading serif or the pencil hand, and don't bring back a typewriter or monospace face.
- **Don't** add a small label above a heading, or number sections.
- **Don't** use a red cross, red crescent or another organisation's branding.
