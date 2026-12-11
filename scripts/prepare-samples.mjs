// Copies the work-sample files into the site and crops the screenshots.
//
//   node scripts/prepare-samples.mjs "<campaign folder>" "<clinic workbook.xlsx>" ["<monthly summary screenshot.png>"]
//
// - public/downloads/   files a visitor can download; the Work samples page also reads its tables from them
// - samples/            source files the page reads but does not offer for download
// - src/assets/samples/ cropped screenshots
//
// Internal reference codes are removed from the copies. Nothing else in a file is changed,
// and the originals are never touched. Needs Node 24+ (it imports a .ts file directly).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { unzip, zip } from '../src/lib/office.ts';

const [campaign, workbook, summaryShot] = process.argv.slice(2);
if (!campaign || !workbook) {
  console.error('Usage: node scripts/prepare-samples.mjs "<campaign folder>" "<clinic workbook.xlsx>" ["<summary screenshot.png>"]');
  process.exit(1);
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => {
  const f = path.join(root, ...p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  return f;
};
const from = (...p) => path.join(campaign, ...p);

/* ---------- remove internal reference codes from the text of a copy ---------- */

const RULES = [
  [/training data for L\d\.\d\./g, 'practice data.'],
  [/ \(you fill[^)]*\)/g, ''],
  [/ \(L\d\.\d minutes, action \d\)/g, ''],
  [/ \(Task [A-Z]\d?\)/g, ''],
  [/Task A uses these cells\./g, 'The Budget sheet uses these cells.'],
  [/Flag rule for Task A:/g, 'Flag rule:'],
  [/\(training role\)/g, '(role in the fictional scenario)'],
  // Word files
  [/FICTIONAL PRACTICE DRAFT - L\d\.\d Task [A-Z]\. Turn on Review > Track Changes before editing\./g, 'FICTIONAL DRAFT for review.'],
  [/Email review exercise/g, 'Email review'],
  [/ \(see L\d\.\d-[^)]*\)/g, ''],
  [/ after instructor feedback/g, ''],
  [/ بعد ملاحظات المدرّب/g, ''],
  [/FICTIONAL ORGANISATION – training portfolio · مؤسسة وهمية لأغراض التدريب/g, 'FICTIONAL ORGANISATION – work sample · مؤسسة وهمية'],
];
const LEFTOVER = /\bL\d\.\d\b|\bTask [A-Z]\d?\b|instructor|exercise|training/i;

const xmlText = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const xmlEscape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const applyRules = (s) => RULES.reduce((t, [re, to]) => t.replace(re, to), s);

function copyClean(src, dest) {
  const entries = [];
  let changed = 0;
  const warn = (text) => LEFTOVER.test(text) && console.warn(`  ! reference left in ${path.basename(dest)}: ${text.slice(0, 90)}`);
  for (const [name, get] of unzip(src)) {
    let data = get();
    if (/^xl\/(sharedStrings|worksheets\/[^/]+)\.xml$/.test(name)) {
      // Excel: each <t> holds a whole cell value (or one rich-text run of it).
      const xml = data.toString('utf8').replace(/(<t\b[^>]*>)([^<]*)(<\/t>)/g, (all, open, text, close) => {
        const next = xmlEscape(applyRules(xmlText(text)));
        if (next !== text) changed++;
        warn(xmlText(next));
        return open + next + close;
      });
      data = Buffer.from(xml, 'utf8');
    } else if (/^word\/(document|header\d*|footer\d*)\.xml$/.test(name)) {
      // Word splits a sentence over several runs, so rules are applied to the paragraph's whole text.
      // A changed paragraph keeps its first run's formatting and loses the others' (fine for the note lines edited here).
      const xml = data.toString('utf8').replace(/<w:p\b[\s\S]*?<\/w:p>/g, (para) => {
        const runs = [...para.matchAll(/<w:t\b[^>]*>([^<]*)<\/w:t>/g)];
        if (!runs.length) return para;
        const before = runs.map((r) => xmlText(r[1])).join('');
        const after = applyRules(before);
        warn(after);
        if (after === before) return para;
        changed++;
        let first = true;
        return para.replace(/<w:t\b[^>]*>[^<]*<\/w:t>/g, () => {
          const out = first ? `<w:t xml:space="preserve">${xmlEscape(after)}</w:t>` : '<w:t></w:t>';
          first = false;
          return out;
        });
      });
      data = Buffer.from(xml, 'utf8');
    }
    entries.push([name, data]);
  }
  fs.writeFileSync(dest, zip(entries));
  console.log(`cleaned  ${path.relative(root, dest)}  (${changed} text items edited)`);
}

/** The filing sample only needs the list of messy names and what each file is. */
function writeFilingList(src, dest) {
  const rows = fs
    .readFileSync(src, 'utf8')
    .split(/\r?\n/)
    .map((l) => l.match(/^\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/))
    .filter(Boolean);
  const body = rows.map((m) => `| ${m[1]} | ${m[2]} | ${m[3]} |`).join('\n');
  fs.writeFileSync(dest, `# Shared folder before filing (FICTIONAL)\n\n| # | Current name | What it actually is |\n|---|---|---|\n${body}\n`);
  console.log(`wrote    ${path.relative(root, dest)}  (${rows.length} files)`);
}

function copy(src, dest) {
  fs.copyFileSync(src, dest);
  console.log(`copied   ${path.relative(root, dest)}`);
}

async function crop(src, dest, left, top, width, height) {
  await sharp(src).extract({ left, top, width, height }).png({ compressionLevel: 9 }).toFile(dest);
  console.log(`cropped  ${path.relative(root, dest)}  ${width}x${height}`);
}

/* ---------- downloads (also the page's data source) ---------- */

const m1 = (...p) => from('portfolio', 'module1', ...p);
copy(workbook, out('public', 'downloads', 'nabd-clinic-register_FICTIONAL.xlsx'));
copyClean(m1('L1.6_Procurement-file_PR-2026-031_FICTIONAL.xlsx'), out('public', 'downloads', 'nabd-procurement-file_PR-2026-031_FICTIONAL.xlsx'));
copyClean(m1('L1.6_Budget-vs-Actual_Nov2026_AI-assisted_FICTIONAL.xlsx'), out('public', 'downloads', 'nabd-budget-vs-actual_2026-11_FICTIONAL.xlsx'));
copyClean(m1('L1.5-Letter-ScheduleChange_EN-AR_AI-assisted_FICTIONAL.docx'), out('public', 'downloads', 'nabd-letter-schedule-change_EN-AR_FICTIONAL.docx'));
const weekly = from('lessons', 'L1.4-practice-files_FICTIONAL');
copy(path.join(weekly, 'weekly_exports', 'DAB_week45.csv'), out('public', 'downloads', 'weekly-reports', 'DAB_week45.csv'));
copy(path.join(weekly, 'weekly_exports', 'KY_week45.csv'), out('public', 'downloads', 'weekly-reports', 'KY_week45.csv'));
copy(path.join(weekly, 'add_later', 'DAB_week46.csv'), out('public', 'downloads', 'weekly-reports', 'DAB_week46.csv'));

/* ---------- read by the page, not offered for download ---------- */

copyClean(m1('L1.5-Email-Reviewed-TrackChanges_FICTIONAL.docx'), out('samples', 'email-review-tracked.docx'));
copyClean(m1('L1.5-Email-Final_AI-assisted_FICTIONAL.docx'), out('samples', 'email-final.docx'));
// The archive's top folder name ("TaskC_Organized_Files") is renamed; the page drops it anyway.
{
  const entries = [...unzip(m1('L1.6_TaskC_Filing-structure_FICTIONAL.zip'))].map(([n, get]) => [n.replace(/^TaskC_Organized_Files\//, 'Organised-files/'), get()]);
  fs.writeFileSync(out('samples', 'filing-after.zip'), zip(entries));
  console.log('wrote    samples/filing-after.zip');
}
writeFilingList(from('lessons', 'L1.6-practice-files_FICTIONAL', 'L1.6_TaskC_Filing-exercise_FICTIONAL.md'), out('samples', 'filing-before.md'));

/* ---------- screenshots: crop away the ribbon, taskbar and anything personal ---------- */

const up = (id) => {
  const f = fs.readdirSync(from('uploads')).find((n) => n.startsWith(id));
  if (!f) throw new Error(`No upload starting with ${id}`);
  return from('uploads', f);
};
await crop(up('2d3c4ae8'), out('src', 'assets', 'samples', 'weekly.png'), 100, 92, 1720, 828);
await crop(up('96ca7ed4'), out('src', 'assets', 'samples', 'procurement.png'), 0, 270, 1118, 316);
await crop(up('0080d9e4'), out('src', 'assets', 'samples', 'register.png'), 0, 232, 1216, 258);
if (summaryShot) await crop(summaryShot, out('src', 'assets', 'samples', 'monthly.png'), 0, 232, 1120, 262);
