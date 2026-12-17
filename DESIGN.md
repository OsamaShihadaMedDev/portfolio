---
name: Osama Shihada · Portfolio
description: A sober health-programme report read like a hospital directory board; headings and figures first, detail one click away.
colors:
  paper: "oklch(99.3% 0.0015 247)"
  paper-deep: "oklch(96.8% 0.004 247)"
  surface: "oklch(100% 0 0)"
  surface-2: "oklch(96.6% 0.005 247)"
  hairline: "oklch(89.5% 0.007 250)"
  firm-line: "oklch(70% 0.012 252)"
  heading: "oklch(19% 0.02 258)"
  ink: "oklch(25% 0.018 256)"
  ink-2: "oklch(37% 0.016 256)"
  ink-3: "oklch(47% 0.014 256)"
  ward-green: "oklch(43% 0.085 160)"
  ward-green-hover: "oklch(36% 0.075 160)"
  ward-green-ink: "oklch(39% 0.08 160)"
  ward-green-wash: "oklch(95.6% 0.022 160)"
  on-green: "oklch(100% 0 0)"
  slate: "oklch(52% 0.075 252)"
  slate-ink: "oklch(43% 0.07 252)"
  slate-wash: "oklch(95.4% 0.014 252)"
  was-bg: "oklch(94.5% 0.028 35)"
  now-bg: "oklch(91% 0.12 95)"
  before: "oklch(74% 0.012 252)"
  night-paper: "oklch(18% 0.016 256)"
  night-surface: "oklch(20.8% 0.017 256)"
  night-ink: "oklch(92.5% 0.008 250)"
  night-heading: "oklch(97.5% 0.005 250)"
  night-green: "oklch(78% 0.11 162)"
typography:
  display:
    fontFamily: "'Public Sans Variable', 'Public Sans', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 4rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "'Public Sans Variable', 'Public Sans', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 3.2rem)"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  title:
    fontFamily: "'Public Sans Variable', 'Public Sans', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 2.2vw, 1.65rem)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  figure:
    fontFamily: "'Public Sans Variable', 'Public Sans', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "'tnum'"
  body:
    fontFamily: "'Public Sans Variable', 'Public Sans', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Public Sans Variable', 'Public Sans', 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.84rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  none: "0"
spacing:
  wrap: "72rem"
  gutter: "clamp(1.1rem, 4.5vw, 2.5rem)"
  section: "clamp(2.5rem, 6vw, 4.25rem)"
  heading-column: "14rem"
components:
  button-primary:
    backgroundColor: "{colors.ward-green}"
    textColor: "{colors.on-green}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.15rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.ward-green-hover}"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.heading}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.15rem"
    height: "2.75rem"
  fold-toggle:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.heading}"
    rounded: "{rounded.none}"
    size: "1.75rem"
  fold-toggle-open:
    backgroundColor: "{colors.heading}"
    textColor: "{colors.paper}"
  nav-link-active:
    textColor: "{colors.heading}"
    typography: "{typography.label}"
---

# Design System: Osama Shihada · Portfolio

## Overview

**Creative North Star: "The Directory Board"**

A health-programme report you read the way you read a hospital's directory board. Each page opens on headings, figures and one line each, and the detail sits behind its heading like a room behind a door. The visitor is a recruiter screening many applications, often on a phone, so the first screen answers who, for what role, and where the proof is. Everything longer opens on click and prints open.

The material is white report paper and ink. One accent, ward green, marks what acts or is open. Square corners, 1px hairlines and a 2px ink rule over each section replace the panels, shadows and pill chips of the previous look. Variety comes from the layout, not from containers: a directory list, a timeline, a row of key figures, framed figures, and plain prose.

The system replaced the warm, rounded "Morning Clinic" look on 2026-12-17, after a viewer called it "too much in your face" and the owner asked for a neat, professional, sober look closer to a UN or WHO report, without imitating either. It rejects the stock clinic site (blue and white, stethoscope stock photos) and any red cross or red crescent imagery.

**Key Characteristics:**
- Cool white paper (light) and ink-blue night (dark); never cream.
- One family, Public Sans variable: semibold (650) heads, regular body, tabular figures.
- Ward green acts and marks the open state; slate is the second data series; yellow only on corrected data.
- No boxes as page structure: rules, hairlines, lists and folds.
- At most four motions, all off under reduced motion.

## Colors

A restrained palette: neutrals plus one accent, each defined for paper (light) and night (dark); print always uses the light values.

### Primary
- **Ward Green** (oklch(43% 0.085 160)): the primary button, the active nav underline, the selected filter tab, bar fills, the role line under the name, links (as Ward Green Ink, oklch(39% 0.08 160)). At night it lifts to oklch(78% 0.11 162).

### Secondary
- **Slate** (oklch(52% 0.075 252)): the second data series in charts (the open-access funnel) and the outline marker for AI-assisted samples. Slate Wash (oklch(95.4% 0.014 252)) backs a note that belongs to that series.

### Tertiary
- **Highlighter Yellow** (oklch(91% 0.12 95)): behind corrected values only. **Correction Rose** (oklch(94.5% 0.028 35)) with a dotted underline marks values as received. **Before Grey** (oklch(74% 0.012 252)) is the "before" bar.

### Neutral
- **Paper** (oklch(99.3% 0.0015 247)) page ground; **Surface** (white) inside figure frames; **Surface 2** for chart tracks.
- **Hairline** (oklch(89.5% 0.007 250)) between rows; **Firm Line** (oklch(70% 0.012 252)) for outline buttons and toggles at rest.
- **Heading** (oklch(19% 0.02 258)) for headings and the 2px section rules; **Ink**, **Ink 2**, **Ink 3** for body, secondary text and labels (all at least 4.5:1 on paper).

### Named Rules
**The One Accent Rule.** Ward green is the only accent. A new element takes green if it acts or is open, slate if it is the second data series, otherwise ink.
**The Highlighter Rule.** Yellow appears only behind data that was corrected. It is never decoration.

## Typography

**Display Font:** Public Sans Variable (with Segoe UI, system-ui)
**Body Font:** Public Sans Variable
**Label/Mono Font:** none

**Character:** A neutral, legible public-service sans, the register of a government or programme report. Semibold at 650 with slight negative tracking for heads; regular for prose. Noto Naskh Arabic sets the Arabic letter in the samples.

### Hierarchy
- **Display** (650, clamp(2.6rem, 6vw, 4rem), 1.02): the name on the home page only.
- **Headline** (650, clamp(2.1rem, 4.4vw, 3.2rem), 1.08): inner page titles.
- **Title** (650, 1.2–1.65rem, 1.2): directory rows, sample and fold headings; section heads at 1.3rem in the left column.
- **Figure** (600, clamp(2rem, 4vw, 2.75rem), 1, tabular): key figures; 2rem in the directory.
- **Body** (400, 1.0625rem, 1.6): prose at most 68ch; leads at 1.15–1.35rem.
- **Label** (600, 0.82–0.86rem): field names, group titles, meta lines.

### Named Rules
**The Tabular-Where-It-Counts Rule.** Tabular numerals in tables, frames, figures and dates; running text keeps proportional figures.

## Layout

A 72rem column with a fluid gutter. Sections are a 2px ink rule spanning the text column, then a 14rem left column holding the section heading beside the content; below 860px the heading stacks. The home introduction is text beside a straight 4:5 portrait (16.5rem), then a four-column facts row with hairlines between. The directory is three rows of title and line, a figure column (11rem) and an arrow. The timeline puts dates in a 10.5rem column. On phones, facts and the timeline become single columns and the portrait sits beside the name at 6.5rem.

## Elevation & Depth

Flat. No shadows anywhere. Depth comes from rules (2px ink over sections, 1px ink under table heads), hairlines between rows, and white figure frames on the paper ground.

### Named Rules
**The Flat Paper Rule.** Nothing floats. A hover changes a colour or moves an arrow; it never lifts a surface.

## Shapes

Square. Corners are 0 everywhere except the round grip of the before/after wipe. Borders are 1px hairlines; the plus/minus toggle is a 1.75rem square. Photos and screenshots are plain rectangles.

## Components

### Buttons
- **Shape:** square (0), min height 2.75rem.
- **Primary:** Ward Green field, white text, 600 weight; hover darkens to oklch(36% 0.075 160).
- **Ghost:** transparent with a 1px Firm Line border; hover turns the border to Heading.
- **Focus:** 2px Ward Green outline, 3px offset.
- **Text link with arrow (`.go`):** 600 weight; the arrow moves 3px on hover.

### Folds (signature)
A row with the heading (and on samples and case-study sections, one line and a meta line) and a square plus toggle on the right. Open, the toggle fills with Heading and the plus turns to a minus. The body opens with a 0.38s ease-out height and fade (motion 1). Links into a closed fold open it first; every fold prints open.

### Directory board (signature)
Numbered destinations without numbers: title, one line, a key figure with its unit, and an arrow. Rows are separated by hairlines; hover turns the title green and moves the arrow 4px (motion 2).

### Key figures and facts rows
Figures: large tabular numbers over a short label, in four columns with hairlines between, under a 2px rule. Facts: label over value, hairlines between, no boxes.

### Figure frames
Charts, tables and screenshots sit in white frames with a 1px hairline, captioned with a frame line (date, window, n).

### Navigation
Wordmark with the Health Icons mark (white glyph on a Heading square, same source as the favicon). Five text links; the current page is Heading, 600, with a 2px Ward Green underline. The theme toggle is a 2.4rem square with a hairline. Below 860px the links wrap to a second row.

### Filter tabs
Text tabs with counts; the selected tab is Heading with a 2px green underline. Used only on the work samples page.

### Motion (at most four)
1. **Folds** open and close (height and opacity, 0.38s ease-out).
2. **Arrows** lean the way they point on hover.
3. **Wipe** between raw and cleaned data, driven by the reader.
4. **Dashboard** bars grow and figures count up once when the dashboard opens.

## Do's and Don'ts

### Do:
- **Do** open every page on headings, figures and one line each; put long text in folds.
- **Do** separate with rules and hairlines; vary the layout (list, timeline, figures, frames) instead of adding containers.
- **Do** keep every figure real or labelled fictional, with its date or frame beside it.
- **Do** define every colour for both themes and check contrast in both.
- **Do** let the CV stay a white sheet that prints on two A4 pages.

### Don't:
- **Don't** use rounded panels, pill chips, shadows, gradients or glass.
- **Don't** put a small label above a heading, or number sections.
- **Don't** add a second accent colour; slate is for data only.
- **Don't** use a red cross, red crescent or another organisation's branding.
- **Don't** use yellow for anything but corrected data.
