# Osama Shihada — portfolio

**Live site:** https://osama-shihada.vercel.app/

The portfolio of Osama Shihada, an MBBS graduate in Gaza looking for health information, MEAL (monitoring, evaluation, accountability and learning) and data roles with humanitarian organisations. It is built for two readers: the recruiter who screens a CV in under a minute, and the hiring manager who wants to open the actual work.

## What is on the site

| Page | What it shows |
|---|---|
| [Profile](https://osama-shihada.vercel.app/) | Summary, skills with links to proof, selected work, experience, education, certifications, languages, contact. |
| [Case study](https://osama-shihada.vercel.app/work/studybuddy/) | Running and monitoring an early-access programme for 156 medical students: enrolment, consent, indicators, results and what changed. |
| [Work samples](https://osama-shihada.vercel.app/work/samples/) | Eight data and office tasks on a fictional mobile-clinic project, each as a before/after table, a screenshot and the file to download. |
| [CV](https://osama-shihada.vercel.app/cv/) | One-column CV that prints to a clean A4 PDF, plus a [Word file](https://osama-shihada.vercel.app/Osama-Shihada-CV.docx) and a [plain-text version](https://osama-shihada.vercel.app/Osama-Shihada-CV.txt) for application forms. |

## How it is built

- **[Astro](https://astro.build/), static output.** No JavaScript is sent to the browser apart from the CV page's print button. Pages are light enough for slow mobile connections.
- **One source of facts.** Everything about Osama lives in [`src/data/profile.ts`](src/data/profile.ts). The web CV, the Word CV and the plain-text CV are all generated from it, so they cannot drift apart.
- **Recruiter- and ATS-friendly.**
  - Standard section headings in the order applicant-tracking systems expect.
  - One-column CV with contact details as text.
  - A real `.docx` with Word heading styles.
  - schema.org `Person` data for search engines.
- **Work samples read from the real files.** The before/after tables are built at build time from the Excel, Word and CSV files in [`public/downloads/`](public/downloads/) and [`samples/`](samples/), using a small zero-dependency reader in [`src/lib/office.ts`](src/lib/office.ts). Replace a file and the page follows.
- **Quiet motion, CSS only.** Rules draw themselves in, corrections are marked in as you scroll, and pages cross-fade. All of it switches off for visitors who ask their system for reduced motion.
- **Design.** A sober humanitarian-report look: report navy, one working blue, white sheets with hairline rules, set in [Archivo](https://fonts.google.com/specimen/Archivo). The design system is written up in [`DESIGN.md`](DESIGN.md).

## Project layout

```
src/
  data/profile.ts       facts: experience, skills (with proof links), education, certificates
  data/samples.ts       the eight work samples, read from their files
  lib/office.ts         reads .xlsx / .docx / .zip; writes .zip (for the Word CV)
  lib/cv.ts             builds the Word and plain-text CV
  pages/                index (profile), work/studybuddy, work/samples, cv, and the CV file endpoints
  layouts/Base.astro    page shell: top bar, footer, meta tags, favicon, view transitions
  styles/global.css     colours, type, sections and motion
public/downloads/       files visitors can download (fictional data)
samples/                source files read by the work-samples page
scripts/
  prepare-samples.mjs   copies sample files in, removes internal reference codes, crops screenshots
  make-icons.mjs        favicon set and the link-preview card (og.png)
```

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321 (shows yellow notes for missing facts)
npm run build    # production build in dist/ (the notes are stripped)
```

Node 24 is required (see `engines` in `package.json`).

## Update and publish

1. Edit `src/data/profile.ts` (and `updated` to today's date), or replace a sample file in `public/downloads/` with the same name.
2. `npm run build` to check it.
3. Commit and push to `main`. Vercel builds and publishes the site automatically.

## About the data

The work samples use **Nabd Mobile Health**, a fictional organisation. All patients, staff, suppliers and figures in those files are invented. Figures about real people on the case-study page appear only in aggregate.

## Credits

Content and documents © Osama Shihada. Built with the help of Claude (Anthropic) as a coding assistant.
