---
name: Osama Shihada · Portfolio
description: A warm, alive portfolio for a medical graduate moving into humanitarian data work: care teal, human coral, a heartbeat line, light and dark.
colors:
  bg: "oklch(98.3% 0.009 195)"
  bg-deep: "oklch(95.6% 0.016 190)"
  surface: "oklch(100% 0 0)"
  surface-2: "oklch(96.4% 0.017 188)"
  line: "oklch(90% 0.018 205)"
  line-strong: "oklch(80% 0.025 210)"
  ink: "oklch(25% 0.035 235)"
  ink-2: "oklch(39% 0.03 232)"
  ink-3: "oklch(48% 0.025 230)"
  heading: "oklch(23% 0.045 238)"
  teal: "oklch(50% 0.1 192)"
  teal-edge: "oklch(36% 0.08 200)"
  on-teal: "oklch(100% 0 0)"
  teal-ink: "oklch(44% 0.09 196)"
  teal-soft: "oklch(93.5% 0.038 185)"
  coral: "oklch(66% 0.165 31)"
  coral-ink: "oklch(51% 0.16 32)"
  coral-soft: "oklch(94.5% 0.035 35)"
  now-bg: "oklch(90.5% 0.13 95)"
  was-bg: "oklch(94% 0.03 35)"
  before: "oklch(72% 0.02 230)"
  night-bg: "oklch(18.5% 0.03 232)"
  night-surface: "oklch(22.5% 0.032 230)"
  night-ink: "oklch(94.5% 0.012 200)"
  night-teal: "oklch(79% 0.12 180)"
  night-coral: "oklch(74% 0.15 32)"
typography:
  display:
    fontFamily: "'Figtree Variable', 'Figtree', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(3rem, 8vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Figtree Variable', 'Figtree', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 5vw, 4.2rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Figtree Variable', 'Figtree', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 1.95rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title-small:
    fontFamily: "'Figtree Variable', 'Figtree', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 700
    lineHeight: 1.1
  role:
    fontFamily: "'Figtree Variable', 'Figtree', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 2.2vw, 1.4rem)"
    fontWeight: 600
    lineHeight: 1.3
  figure:
    fontFamily: "'Figtree Variable', 'Figtree', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "'tnum'"
  body:
    fontFamily: "'Figtree Variable', 'Figtree', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "'Figtree Variable', 'Figtree', 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 600
    lineHeight: 1.5
  frame:
    fontFamily: "'Figtree Variable', 'Figtree', 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.84rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum'"
rounded:
  sm: "0.75rem"
  md: "1.25rem"
  lg: "1.75rem"
  pill: "999px"
spacing:
  wrap: "72rem"
  gutter: "clamp(1rem, 4.5vw, 2.5rem)"
  section: "clamp(2.25rem, 5vw, 3.5rem)"
  heading-column: "13rem"
components:
  button-primary:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.on-teal}"
    rounded: "{rounded.pill}"
    padding: "0.65rem 1.35rem"
    height: "2.9rem"
  button-primary-edge:
    backgroundColor: "{colors.teal-edge}"
    rounded: "{rounded.pill}"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.heading}"
    rounded: "{rounded.pill}"
    padding: "0.65rem 1.35rem"
    height: "2.9rem"
  capsule:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.teal-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.7rem"
  capsule-coral:
    backgroundColor: "{colors.coral-soft}"
    textColor: "{colors.coral-ink}"
    rounded: "{rounded.pill}"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "1.2rem 1.35rem"
  nav-link-active:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.teal-ink}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.85rem"
  contact-panel:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.on-teal}"
    rounded: "{rounded.lg}"
---

# Design System: Osama Shihada · Portfolio

## Overview

**Creative North Star: "Morning Clinic, Night Shift"**

A friendly, hand-made personal site with the warmth of a good teacher's blog, built from a health worker's world. Rounded type, rounded panels and things that press and spring make it feel alive; the materials keep it professional: care teal for action, coral for people and the heartbeat, a yellow highlighter for corrected data, and soft hued shadows instead of rules. Light mode is a cool, bright clinic morning; dark mode is the night shift, deep teal-ink with glowing mint and coral. The site follows the visitor's system setting until they choose.

The signature is a coral ECG trace drawn under the name. It appears once, animated, in the hero, and again still and faint in the contact panel. Every figure on the site is real or labelled fictional, and every animation shows something true: a trace, a press, a wipe from raw to clean data, bars growing to real values.

The system replaced a sober UN-report look on 2026-12-13 at the owner's request. It rejects the stock clinic site (blue and white, stethoscope stock photos) and any red cross or red crescent imagery, which is a protected emblem.

**Key Characteristics:**
- Cool aqua-white ground with white rounded panels (light); deep teal-ink ground with panels one step lighter (dark).
- One family, Figtree variable: bold and tight for display, regular for prose.
- Teal acts, coral is human, yellow marks corrections, grey-blue means "before".
- Pill buttons; the primary is a pressable keycap on a darker edge.
- Exactly four motions, all off under reduced motion.

## Colors

A full palette with three named roles on a cool neutral ground, each defined twice: morning (light) and night (dark).

### Primary
- **Care Teal** (teal): primary buttons, the brand mark, the contact panel, focus rings, bar fills, list markers, the slider divider. Its deep **Keycap Edge** (teal-edge) is the layer under the primary button. **Teal Ink** (teal-ink) is the text tone: links, the role line, page subtitles, skill-group titles. **Teal Wash** (teal-soft) fills capsules, the active nav pill and rank badges.

### Secondary
- **Human Coral** (coral): the ECG trace, the availability dot, the open-access bars, diamond markers on alternate experience groups. **Coral Ink** (coral-ink) is proof links and coral capsule text. **Coral Wash** (coral-soft) is the availability capsule, the "made with AI" notes, the limits box and dashboard callouts.

### Tertiary
- **Highlighter Yellow** (now-bg): behind corrected values only ("now" marks). **Correction Rose** (was-bg) with a dotted underline marks values as received. **Before Grey** (before) is the "before" series in charts.

### Neutral
- **Morning Ground** (bg), **Deep Ground** (bg-deep: footer, dashboard tray), **Panel White** (surface), **Panel Tint** (surface-2: chart tracks, side facts, counts).
- **Hairline** (line) and **Firm Line** (line-strong: table heads, outline buttons).
- **Heading Ink** (heading), **Ink** (ink), **Ink 2** (ink-2: pitch, bullets), **Ink 3** (ink-3: dates, labels, frames).
- Night versions (night-*) replace every token under `[data-theme='dark']`; print always uses the light values.

### Named Rules
**The Three Roles Rule.** Teal acts, coral is human, yellow corrects. A new element takes the role its meaning asks for, never a fourth hue.

**The Highlighter Rule.** Yellow appears only behind data that was corrected. It is never decoration.

## Typography

**Display Font:** Figtree Variable (with Segoe UI, system-ui)
**Body Font:** Figtree Variable
**Label/Mono Font:** none

**Character:** One clean geometric sans, friendly but quiet. At 700 with tight tracking it carries the name and page titles; at 400 it reads plainly for long prose. Chosen on 2026-12-13 to replace Rubik, which the owner found too heavy; an Arabic version will need a companion Arabic face.

### Hierarchy
- **Display** (700, clamp(3rem, 8vw, 5.5rem), 0.95, -0.035em): the name in the home hero only.
- **Headline** (700, clamp(2.2rem, 5vw, 4.2rem), 1.02, -0.03em): inner page titles.
- **Title** (700, clamp(1.5rem, 2.6vw, 1.95rem), 1.1): section headings in the left column; prose h2 at clamp(1.5rem, 2.8vw, 2rem).
- **Title small** (700, 1.05–1.3rem): panel titles, group titles, sample sub-heads.
- **Role** (600, clamp(1.15rem, 2.2vw, 1.4rem), teal ink): the role line and page subtitles.
- **Figure** (700, 1.6rem, tabular): dashboard counts; the share figure goes to clamp(2.6rem, 5vw, 3.4rem).
- **Body** (400, 1.0625rem, 1.65): prose, max 68ch; the hero pitch 1.13rem at 58ch.
- **Label** (600, 0.78–0.84rem): field names, capsules, frames.

### Named Rules
**The Tabular-Where-It-Counts Rule.** Tabular numerals only in tables, frames and figures; running text keeps proportional figures.

## Layout

A 72rem column with a fluid gutter. Profile sections put the heading in a 13rem sticky left column and the content beside it; below 860px the heading stacks on top. The hero is two columns (text 1.35fr, portrait 1fr) and stacks below 900px. The case study opens with a full-width dashboard tray (2×2 panels, one column below 960px), then a 12rem sticky contents list beside the prose. Work samples open with a responsive grid of sample cards (min 21rem). Section rhythm is clamp(2.25rem, 5vw, 3.5rem); groups inside a section use 1–2.25rem. The header is sticky on wide screens and static on phones, where the nav wraps under the brand.

## Elevation & Depth

Depth is soft, hued shadow, never hard offsets or rules. Panels rest on a small shadow; feature panels carry a medium one; link cards lift to the large one on hover. In dark mode the shadows deepen to near-black. The only stacked material is the primary button's keycap edge and the tilted teal card behind the portrait.

### Shadow Vocabulary
- **Rest** (`--shadow-sm`): panels, tiles.
- **Raised** (`--shadow`): dashboard panels, exhibits, the facts card, the photo.
- **Lifted** (`--shadow-lift`): a link card under the pointer.

### Named Rules
**The Lift-On-Intent Rule.** Shadows grow only in answer to a pointer; nothing pulses or floats on its own.

## Shapes

Generous, friendly curves: 0.75rem for small panels, list cards and table papers; 1.25rem for panels; 1.75rem for the dashboard tray, contact panel and portrait; full pills for buttons, nav links, capsules and the theme switch. Diamonds (a rotated rounded square) mark experience groups. The portrait sits on a teal card rotated 4°.

## Components

### Buttons
- **Shape:** full pill (999px), min height 2.9rem.
- **Primary:** a keycap. Teal face lifted 4px over a Keycap Edge; on hover it rises to about 6px with a spring; on press it sinks to 1px in 80ms.
- **Ghost:** white pill with a 1.5px firm-line ring; on hover it rises 2px, the ring turns teal and a soft shadow appears.
- **On teal:** inside the contact panel the primary becomes a white keycap and the ghost a translucent white ring.
- **Focus:** 2.5px teal outline, 3px offset, on the face.

### Chips (capsules)
- **Style:** pill, Teal Wash with Teal Ink text (tools, "Case study"); coral variant for status and fictional-data notices; plain variant (Panel Tint, Ink 2) for tool names on sample cards.

### Cards / Containers
- **Corner Style:** 1.25rem (panels), 0.75rem (list cards).
- **Background:** Panel White on the ground; Panel Tint for side facts and counts.
- **Shadow Strategy:** see Elevation.
- **Border:** 1px Hairline.
- **Internal Padding:** 1–1.35rem.

### Navigation
- Brand mark (the "heart-cardiogram" icon from Health Icons, healthicons.org, public domain, in coral on a night-blue rounded square; the same mark is the favicon) and name on the left; four pill links on the right, Ink 2 at rest, Panel Tint on hover, Teal Wash with Teal Ink and 600 weight when current; a round theme switch showing the mode you would switch to.

### Programme dashboard (signature)
A Deep Ground tray holding four white panels: a funnel (label and count over a rounded track, note below), paired before/during bars with a "times as many" capsule, a coral funnel with a coral-wash callout, and a large share figure with ranked badges. A one-line note says the view was built for the site from the programme's figures.

### Before/after wipe (signature)
Two row-aligned tables stacked in one cell; the cleaned table is clipped from a teal divider with a round grip. A labelled range input (Before … After) is the accessible control; mouse drags anywhere, touch drags from the grip. In print the tables stack.

### Motion (exactly four)
1. **ECG trace** draws once under the name on load (1.9s).
2. **Spring** lift and press on buttons and link cards (`--spring`, a linear() spring).
3. **Wipe** between raw and clean data, driven by the reader.
4. **Dashboard** bars grow and figures count up once as each panel enters view (1.1s ease-out, staggered).
Everything is at its final state without JavaScript and under reduced motion. No page transitions.

## Do's and Don'ts

### Do:
- **Do** follow the Three Roles Rule: teal acts, coral is human, yellow corrects.
- **Do** keep every figure real or labelled fictional, with its date or frame beside it.
- **Do** define every colour for both themes, and check contrast in both.
- **Do** keep motion to the four named effects, each with a reduced-motion state that is already final.
- **Do** let the CV stay a white sheet in both themes, as it prints.

### Don't:
- **Don't** use a red cross, red crescent or any medical emblem; the O-and-heartbeat mark is the brand.
- **Don't** add hard offset shadows, gradient text, glass, side stripes or kickers above headings.
- **Don't** use yellow for anything but corrected data.
- **Don't** add page transitions, scroll-drawn rules or ambient looping animation.
- **Don't** apply tabular numerals to running text.
