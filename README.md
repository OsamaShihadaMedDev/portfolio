# Osama Shihada — portfolio

**Live site:** https://osama-shihada.vercel.app/

The portfolio of Osama Shihada, an MBBS graduate in Gaza looking for health information, MEAL (monitoring, evaluation, accountability and learning) and data roles with humanitarian organisations. It is built for two readers: the recruiter who screens a CV in under a minute, and the hiring manager who wants to open the actual work.

## What is on the site

| Page | What it shows |
|---|---|
| [Profile](https://osama-shihada.vercel.app/) | Summary, NGO work samples, projects, skills with links to the work behind them, experience, references, education, awards and certificates, languages, contact. |
| [NGO work samples](https://osama-shihada.vercel.app/work/samples/) | Data and office tasks on a fictional mobile-clinic project, grouped by where they sit in a programme (collect, register and clean, count and report, listen and respond, run the office), each with its table, a screenshot or form, and the file to download. |
| [StudyBuddy AI](https://osama-shihada.vercel.app/work/studybuddy/) | Case study of a study platform built by a medical student in Gaza to support fellow students: a programme dashboard, then the early-access programme for 156 participants, its indicators, results, consent and limits. |
| [Health tools](https://osama-shihada.vercel.app/work/tools/) | Luminary (clinical questions answered with cited, graded evidence) and the Clinical Reasoning Assistant (what to ask a patient next): how each works, an example, and its limits. |
| [CV](https://osama-shihada.vercel.app/cv/) | One-column CV as a [PDF](https://osama-shihada.vercel.app/Osama-Shihada-CV.pdf), a [Word file](https://osama-shihada.vercel.app/Osama-Shihada-CV.docx) and a [plain-text version](https://osama-shihada.vercel.app/Osama-Shihada-CV.txt) for application forms. |

Not in the menu and kept out of search results, for linking from an application:

| Page | What it shows |
|---|---|
| [One page](https://osama-shihada.vercel.app/one-page/) | An A4 summary with the work samples by stage and a QR code that opens them; also as a [PDF](https://osama-shihada.vercel.app/Osama-Shihada-portfolio.pdf). |
| [For MEAL and data roles](https://osama-shihada.vercel.app/for/meal/), [for health field roles](https://osama-shihada.vercel.app/for/health/), [for office roles](https://osama-shihada.vercel.app/for/office/) | What postings of that kind ask for, each need linked to the work that shows it, and the experience that fits. Edit them in [`src/data/roles.ts`](src/data/roles.ts). |
| ar/ (draft) | The profile in Arabic. Built only once Osama has read it (see Drafts below). |

## How it is built

- **[Astro](https://astro.build/), static output.** Only a few small scripts reach the browser: the light/dark switch, the before/after slider and the dashboard. Pages are light enough for slow mobile connections.
- **One source of facts.** Everything about Osama lives in [`src/data/profile.ts`](src/data/profile.ts). The web CV, the Word CV and the plain-text CV are all generated from it, so they cannot drift apart.
- **Recruiter- and ATS-friendly.**
  - Standard section headings in the order applicant-tracking systems expect.
  - One-column CV with contact details as text.
  - A real `.docx` with Word heading styles.
  - schema.org `Person` data for search engines.
- **Work samples read from the real files.** The before/after tables are built at build time from the Excel, Word and CSV files in [`public/downloads/`](public/downloads/) and [`samples/`](samples/), using a small zero-dependency reader in [`src/lib/office.ts`](src/lib/office.ts). Replace a file and the page follows.
- **Headlines first.** Every page opens on headings, key figures and one line each. Longer text sits in sections that open on click, and links into a closed section open it. When printed, every section prints open.
- **Drafts stay off the live site.** Work that waits for Osama's word is listed in [`src/data/pending.ts`](src/data/pending.ts): two samples whose authorship he has to confirm, and the Arabic page. Their pages, skills, links and download files are left out of the live build, and `npm run dev` shows them with a yellow note. `SHOW_DRAFTS=1 npm run build` builds them too, for a local check. To publish one, remove its entry (and, for a sample, set its `made` line in `samples.ts`).
- **Visit counts without cookies.** [Vercel Web Analytics](https://vercel.com/docs/analytics) counts page views (switch it on in the Vercel project, under Analytics). To see which application a visit came from, add `?ref=` and a short tag to the link you send, such as `https://osama-shihada.vercel.app/for/meal/?ref=tfp-meal`. The tag is kept for the visit and shows in the counts as a path starting `/ref/tfp-meal/`; the address the visitor sees does not change.
- **Four animations, no more.** Sections slide open like a card pulled from a file, arrows lean the way they point, a slider wipes between raw and cleaned clinic data, and the StudyBuddy dashboard counts up when opened. All of it switches off for visitors who ask their system for reduced motion.
- **Design.** A researcher's card file in blue ink: pale blue ruled paper, navy ink, a navy line under every heading, headings in [Young Serif](https://fonts.google.com/specimen/Young+Serif), reading text in [Literata](https://fonts.google.com/specimen/Literata), short pencil notes in [Just Another Hand](https://fonts.google.com/specimen/Just+Another+Hand), and pale blue file tabs for the menu. Yellow highlighter marks corrected data. Light and dark modes follow the visitor's system until they choose. The design system is written up in [`DESIGN.md`](DESIGN.md).

## Project layout

```
src/
  data/profile.ts       facts: experience, skills (with proof links), education, certificates
  data/samples.ts       the work samples, read from their files, and the stages they sit in
  data/pending.ts       drafts kept off the live site until Osama answers (two samples, the Arabic page)
  data/roles.ts         the pages for one kind of job each (for/meal, for/health, for/office)
  data/studybuddy.ts    the StudyBuddy programme figures (home preview, dashboard, and the CSV at work/studybuddy/figures.csv)
  data/tools.ts         Luminary and the Clinical Reasoning Assistant (work/tools; demoReady shows or hides the live link)
  assets/logos/         logos of the places Osama studied, worked or was certified; not shown on the site at the moment (sources under Credits)
  assets/illos/         the picture at the top of the work samples page (credit below)
  assets/mark.svg       the header mark, written by scripts/make-icons.mjs
  assets/tools/         screenshots of Luminary and the Clinical Reasoning Assistant
  lib/office.ts         reads .xlsx / .docx / .zip; writes .zip (for the Word CV)
  lib/cv.ts             builds the Word and plain-text CV
  pages/                index (profile), work/studybuddy, work/tools, work/samples, cv, one-page, for/[role], ar/ (draft),
                        the CV file endpoints, and downloads/ (the feedback CSV, and the form files of samples on the build)
  components/Keep.astro keeps hyphenated words whole, so a PDF reader does not join them ("AlAzhar")
  layouts/Base.astro    page shell: top bar, footer, meta tags, favicon, opening sections from links and for print
  styles/global.css     colours, type, sections and motion
public/downloads/       files visitors can download (fictional data)
public/*.pdf            the CV and the one-page summary, printed by scripts/make-pdfs.mjs
samples/                source files read by the work-samples page
samples/forms/          the KoboToolbox form files, offered for download only once their samples are shown
scripts/
  make-pdfs.mjs         builds the live version and prints cv/ and one-page/ to PDF with the local Chrome
  make-icons.mjs        favicon set, header mark and link-preview card (og.png); pass an icon name to switch icons
  icons/                the Health Icons the favicon can use
```

The sample files are copied in by two scripts that stay on Osama's computer, because they read his own folders.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321 (shows yellow notes for missing facts)
npm run build    # production build in dist/ (the notes are stripped)
```

Node 24 is required (see `engines` in `package.json`).

## Update and publish

1. Edit `src/data/profile.ts` (and `updated` to today's date), or replace a sample file in `public/downloads/` with the same name.
2. `npm run build` to check it. If the CV facts changed, run `node scripts/make-pdfs.mjs` too, so the two PDFs match.
3. Commit and push to `main`. Vercel builds and publishes the site automatically.

## About the data

The work samples use **Nabd Mobile Health**, a fictional organisation. All patients, staff, suppliers and figures in those files are invented. The cases shown for the two health tools are invented or general questions, with no real patients. Figures about real people on the StudyBuddy page appear only in aggregate.

## Credits

- Organisation logos (src/assets/logos/) belong to their owners and are shown only to identify where Osama studied, worked or was certified. Sources: each organisation's own website (Al-Azhar, AMIDEAST, Flat6Labs, PalMed Europe, DisasterReady), Wikimedia Commons (Duolingo, Anthropic, Upwork, ETS TOEFL), Flags of the World (Nasser Medical Complex), the StudyBuddy pitch deck (Corti), and the TAQAT certificate (TAQAT wordmark).
- Favicon and header mark: "medical-records" from [Health Icons](https://healthicons.org), public domain (CC0). Other options in scripts/icons/ are from the same set.
- The "Data warehouse" picture on the work samples page is from [Illos](https://illos.dev), free for commercial use ([licence](https://illos.dev/license)); its licence note stays inside the file.

Content and documents © Osama Shihada. Built with the help of Claude (Anthropic) as a coding assistant.
