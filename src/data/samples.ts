// Work samples. Every table on the Work samples page is read from the real files at build time:
//   public/downloads/  files a visitor can download
//   samples/           source files that are read but not offered for download
//   samples/forms/     download files of samples still in src/data/pending.ts: served by src/pages/downloads/[form].xlsx.ts
//                      only once the sample is shown, so a hidden sample has no file at a public address either
// Replace a file and rebuild, and the page follows. A sample whose files are missing is left out.
// To refresh the files, run scripts/prepare-samples.mjs (see README).
import fs from 'node:fs';
import path from 'node:path';
import { readWorkbook, readDocx, zipEntries, records, fromSerial, colName, type Sheet, type Cell, type Paragraph } from '../lib/office.ts';
import { pending, shown } from './pending.ts';

const root = process.cwd();
const dl = (name: string) => path.join(root, 'public', 'downloads', name);
const src = (name: string) => path.join(root, 'samples', name);
const formFile = (name: string) => path.join(root, 'samples', 'forms', name);
const has = (...files: string[]) => files.every((f) => fs.existsSync(f));

const FILE = {
  register: 'nabd-clinic-register_FICTIONAL.xlsx',
  procurement: 'nabd-procurement-file_PR-2026-031_FICTIONAL.xlsx',
  budget: 'nabd-budget-vs-actual_2026-11_FICTIONAL.xlsx',
  letter: 'nabd-letter-schedule-change_EN-AR_FICTIONAL.docx',
  weekly: ['weekly-reports/DAB_week45.csv', 'weekly-reports/DAB_week46.csv', 'weekly-reports/KY_week45.csv'],
  survey: 'nabd-exit-survey_XLSForm_FICTIONAL.xlsx',
  screeningBefore: 'nabd-muac-screening_as-received_FICTIONAL.xlsx',
  screeningAfter: 'nabd-muac-screening_fixed_FICTIONAL.xlsx',
  feedbackLog: 'feedback-log_FICTIONAL.tsv',
  feedbackFlow: 'feedback-flow_FICTIONAL.tsv',
  feedbackChannels: 'feedback-channels_FICTIONAL.tsv',
};

/* ---------- small helpers ---------- */

export interface Download {
  href: string;
  label: string;
  kind: string;
  size: string;
}
function download(name: string, label: string, from = dl): Download | undefined {
  if (!has(from(name))) return undefined;
  const kb = fs.statSync(from(name)).size / 1024;
  return {
    href: `downloads/${name}`,
    label,
    kind: path.extname(name).slice(1).toUpperCase(),
    size: kb < 1 ? '1 KB' : kb < 1000 ? `${Math.round(kb)} KB` : `${(kb / 1024).toFixed(1)} MB`,
  };
}
const downloads = (...list: (Download | undefined)[]) => list.filter((d): d is Download => !!d);

const day = (serial: Cell) =>
  typeof serial === 'number' ? fromSerial(serial).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : String(serial ?? '');
const month = (serial: Cell) =>
  typeof serial === 'number' ? fromSerial(serial).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : String(serial ?? '');
const num = (v: Cell) => (typeof v === 'number' ? v : Number(String(v ?? '').replace(/[^0-9.-]/g, '')) || 0);
const str = (v: Cell) => (v === null || v === undefined ? '' : String(v));
export const money = (n: number) => n.toLocaleString('en-GB', { maximumFractionDigits: 0 });
const sheetOf = (book: Sheet[], name: RegExp) => book.find((s) => name.test(s.name));
/** The row of a label in column A. */
function rowOf(sheet: Sheet, label: RegExp, col = 'A'): number {
  for (let r = 1; r <= sheet.rows; r++) if (label.test(str(sheet.cells.get(col + r) ?? null))) return r;
  return 0;
}
const yesNo = (v: Cell) => (/^\s*y/i.test(str(v)) ? 'Yes' : /^\s*n/i.test(str(v)) ? 'No' : str(v));

let registerBook: Sheet[] | undefined;
const register = () => (registerBook ??= readWorkbook(dl(FILE.register)));

/* ---------- 1. Weekly reports: three exports cleaned and merged ---------- */

export interface Mark {
  text: string;
  mark?: boolean;
}
export type CleanRow = { cells: Mark[] } | { removed: string };

function weekly() {
  if (!has(dl(FILE.register), ...FILE.weekly.map(dl))) return null;
  const out = sheetOf(register(), /wee+kly/i);
  if (!out) return null;
  const clean = new Map(records(out).map((r) => [str(r['Record-ID']), r]));

  const cols = ['Record-ID', 'Visit date', 'Full Name', 'Sex', 'Age'];
  const heads = ['Record', 'Visit date', 'Full name', 'Sex', 'Age'];
  const before: Mark[][] = [];
  const after: CleanRow[] = [];
  const seen = new Set<string>();
  const examples: { field: string; before: string; after: string }[] = [];
  let recordsIn = 0;
  let blank = 0;
  let duplicates = 0;
  let fixed = 0;

  for (const file of FILE.weekly) {
    const lines = fs.readFileSync(dl(file), 'utf8').replace(/^﻿/, '').split(/\r?\n/);
    const head = lines[0].split(',').map((h) => h.trim());
    const body = lines.slice(1);
    while (body.length && body.at(-1) === '') body.pop();
    for (const line of body) {
      if (!line.trim()) {
        blank++;
        before.push(cols.map(() => ({ text: '' })));
        after.push({ removed: 'Blank row removed' });
        continue;
      }
      recordsIn++;
      const parts = line.split(',');
      const raw = Object.fromEntries(head.map((h, i) => [h, parts[i] ?? '']));
      const done = clean.get(raw['Record-ID']);
      if (!done) {
        const key = `${raw['Patient ID']}|${raw['Visit date']}`;
        duplicates += seen.has(key) ? 1 : 0;
        before.push(cols.map((c) => ({ text: raw[c], mark: true })));
        after.push({ removed: seen.has(key) ? 'Duplicate removed: same patient, same day' : 'Row removed' });
        continue;
      }
      seen.add(`${raw['Patient ID']}|${raw['Visit date']}`);
      const row: Mark[] = [];
      const fixedRow: Mark[] = [];
      cols.forEach((c, i) => {
        const was = raw[c];
        const now = c === 'Visit date' ? day(done[c]) : str(done[c]);
        // Dates change form in every row (text to a real date), so they are described once, not marked per cell.
        const changed = c !== 'Visit date' && was !== now;
        if (changed) {
          fixed++;
          if (!examples.some((e) => e.field === heads[i])) examples.push({ field: heads[i], before: was, after: now });
        }
        row.push({ text: was, mark: changed });
        fixedRow.push({ text: now, mark: changed });
      });
      before.push(row);
      after.push({ cells: fixedRow });
    }
  }
  return {
    heads,
    before,
    after,
    examples,
    files: FILE.weekly.length,
    recordsIn,
    blank,
    duplicates,
    fixed,
    rowsOut: clean.size,
    downloads: downloads(
      ...FILE.weekly.map((f) => download(f, `Raw file ${path.basename(f)}`)),
      download(FILE.register, 'Clinic workbook with the saved cleaning steps'),
    ),
  };
}

/* ---------- 2. Monthly visits: formula summary and pivot table, reconciled ---------- */

function monthly() {
  if (!has(dl(FILE.register))) return null;
  const sum = sheetOf(register(), /^summary$/i);
  const piv = sheetOf(register(), /^pivot$/i);
  if (!sum || !piv) return null;

  const head = rowOf(sum, /^site$/i);
  const summary: { site: string; female: number; male: number; total: number; isTotal: boolean }[] = [];
  for (let r = head + 1; r <= sum.rows; r++) {
    const site = str(sum.cells.get('A' + r) ?? null);
    if (!site) continue;
    summary.push({ site, female: num(sum.cells.get('B' + r) ?? 0), male: num(sum.cells.get('C' + r) ?? 0), total: num(sum.cells.get('D' + r) ?? 0), isTotal: /^total$/i.test(site) });
  }

  const pHead = rowOf(piv, /^row labels$/i);
  type PRow = { label: string; female: number; male: number; total: number; kind: 'site' | 'group' | 'total' };
  const pivot: PRow[] = [];
  for (let r = pHead + 1; r <= piv.rows; r++) {
    const label = str(piv.cells.get('A' + r) ?? null);
    if (!label) continue;
    const kind = /^grand total$/i.test(label) ? 'total' : /^site\b/i.test(label) ? 'site' : 'group';
    pivot.push({ label, female: num(piv.cells.get('B' + r) ?? 0), male: num(piv.cells.get('C' + r) ?? 0), total: num(piv.cells.get('D' + r) ?? 0), kind });
  }
  // A pivot in compact layout leaves the site rows empty; fill them with the sum of the age groups under them.
  pivot.forEach((row, i) => {
    if (row.kind !== 'site') return;
    for (let k = i + 1; k < pivot.length && pivot[k].kind === 'group'; k++) {
      row.female += pivot[k].female;
      row.male += pivot[k].male;
      row.total += pivot[k].total;
    }
  });
  const noted = rowOf(piv, /^pivot total$/i, 'F');
  return {
    month: month(sum.cells.get('B2') ?? null),
    summary,
    pivot,
    summaryTotal: summary.find((r) => r.isTotal)?.total ?? 0,
    pivotTotal: pivot.find((r) => r.kind === 'total')?.total ?? 0,
    firstPivotCount: noted ? num(piv.cells.get('F' + (noted + 1)) ?? 0) : 0,
    downloads: downloads(download(FILE.register, 'Clinic workbook: Register, Summary and Pivot sheets')),
  };
}

/* ---------- 3. Purchase file: quotes, bid analysis, order, goods received ---------- */

function procurement() {
  if (!has(dl(FILE.procurement))) return null;
  const book = readWorkbook(dl(FILE.procurement));
  const quotes = sheetOf(book, /quotes/i);
  const bid = sheetOf(book, /bid/i);
  const grn = sheetOf(book, /grn/i);
  const po = sheetOf(book, /_po$/i);
  if (!quotes || !bid || !grn || !po) return null;

  // Quotes as the suppliers wrote them.
  const written: { supplier: string; total: number; expiry: string; delivery: string }[] = [];
  for (let r = 1; r <= quotes.rows; r++) {
    const m = str(quotes.cells.get('A' + r) ?? null).match(/^QUOTE \d+ – (.+?)(?: \(FICTIONAL\))?$/);
    if (!m) continue;
    const field = (label: RegExp) => {
      for (let k = r + 1; k <= r + 10; k++) if (label.test(str(quotes.cells.get('A' + k) ?? null))) return quotes.cells.get('B' + k) ?? null;
      return null;
    };
    written.push({ supplier: m[1], total: num(field(/^total/i)), expiry: str(field(/^expiry/i)), delivery: str(field(/^delivery/i)) });
  }

  // The bid analysis as filled in.
  const at = (label: RegExp) => {
    const r = rowOf(bid, label);
    return written.map((_, i) => bid.cells.get(colName(i + 2) + r) ?? null);
  };
  const price = at(/^unit price/i).map(num);
  const recalculated = at(/recalculated/i).map(num);
  const registered = at(/registered/i).map(yesNo);
  const shelfLife = at(/shelf life/i).map(yesNo);
  const onTime = at(/^delivery by/i).map(yesNo);
  const compliant = at(/^compliant/i).map(yesNo);
  const cols = written.map((q, i) => ({
    ...q,
    price: price[i],
    recalculated: recalculated[i],
    registered: registered[i],
    shelfLife: shelfLife[i],
    onTime: onTime[i],
    compliant: compliant[i],
    selected: compliant[i] === 'Yes' && recalculated[i] === Math.min(...recalculated.filter((_, k) => compliant[k] === 'Yes')),
  }));

  const line = rowOf(grn, /^item$/i) + 1;
  const g = (col: string) => num(grn.cells.get(col + line) ?? 0);
  const cheapest = cols.reduce((a, b) => (b.recalculated < a.recalculated ? b : a));
  return {
    quotes: cols,
    selected: cols.find((q) => q.selected),
    cheapest,
    poNumber: str(po.cells.get('B' + rowOf(po, /^po number/i)) ?? null),
    received: { ordered: g('B'), delivered: g('C'), accepted: g('D'), rejected: g('E'), outstanding: g('G') },
    downloads: downloads(download(FILE.procurement, 'Purchase file: request, quotes, bid analysis, order, goods received note')),
  };
}

/* ---------- 4. Filing: messy names to a dated folder structure ---------- */

function filing() {
  if (!has(src('filing-before.md'), src('filing-after.zip'))) return null;
  const before = fs
    .readFileSync(src('filing-before.md'), 'utf8')
    .split(/\r?\n/)
    .map((l) => l.match(/^\|\s*\d+\s*\|\s*([^|]+?)\s*\|/)?.[1])
    .filter((n): n is string => !!n)
    // A patient's name and ID number in a file name is a data protection problem, not only a naming one.
    .map((name) => ({ text: name, mark: /\d{9}/.test(name) }));
  const folders = new Map<string, Mark[]>();
  for (const entry of zipEntries(src('filing-after.zip')).sort()) {
    if (entry.endsWith('/')) continue;
    const parts = entry.split('/').slice(1); // drop the archive's own top folder
    const folder = parts.slice(0, -1).join(' / ');
    if (!folders.has(folder)) folders.set(folder, []);
    folders.get(folder)!.push({ text: parts.at(-1)!, mark: /register/i.test(parts.at(-1)!) });
  }
  return { before, folders: [...folders].map(([folder, files]) => ({ folder, files })), count: before.length };
}

/* ---------- 5. Donor email reviewed with track changes ---------- */

function email() {
  if (!has(src('email-review-tracked.docx'), src('email-final.docx'))) return null;
  const tracked = readDocx(src('email-review-tracked.docx'));
  const final = readDocx(src('email-final.docx'));

  // The draft as it was handed over: everything except what the review inserted. Text the review deleted is marked.
  const draft: Mark[][] = tracked.paragraphs
    .filter((p) => !/^FICTIONAL (PRACTICE )?DRAFT/.test(p.text))
    .map((p) => {
      const runs: Mark[] = p.runs.filter((r) => r.change !== 'ins').map((r) => ({ text: r.text, mark: r.change === 'del' }));
      const all = runs.map((r) => r.text).join('');
      // The draft had no subject at all; say so instead of showing an empty line.
      if (/Subject:\s*$/.test(all)) runs.push({ text: '(left empty)', mark: true });
      // A change inside a very short line (a greeting, a sign-off) reads better marked as a whole.
      if (all.trim().length < 16 && runs.some((r) => r.mark)) return [{ text: all, mark: true }];
      return runs;
    })
    .filter((runs) => runs.some((r) => r.text.trim()));

  const texts = final.paragraphs.map((p) => p.text.trim());
  const start = texts.findIndex((t) => /^1\. Final email/.test(t));
  const mid = texts.findIndex((t) => /^2\. Review record/.test(t));
  const end = texts.findIndex((t) => /^Result:/.test(t));
  if (start < 0 || mid < 0) return null;
  const sent = texts.slice(start + 1, mid);
  // The review record is a two-column table: problem, then who caught it.
  const cells = texts.slice(mid + 3, end < 0 ? undefined : end);
  const caught: string[] = [];
  for (let i = 0; i + 1 < cells.length; i += 2) if (/Osama/.test(cells[i + 1])) caught.push(cells[i]);
  return { draft, sent, caught, comments: tracked.comments.map((c) => c.text), insertions: tracked.insertions, deletions: tracked.deletions };
}

/* ---------- 6. Budget against spending for one month ---------- */

function budget() {
  if (!has(dl(FILE.budget))) return null;
  const book = readWorkbook(dl(FILE.budget));
  const settings = sheetOf(book, /settings/i);
  const plan = sheetOf(book, /^budget$/i);
  const tx = sheetOf(book, /transactions/i);
  if (!settings || !plan || !tx) return null;
  const setting = (label: RegExp) => num(settings.cells.get('B' + rowOf(settings, label)) ?? 0);
  const rate = setting(/^exchange rate/i);
  const from = setting(/month start/i);
  const to = setting(/month end/i);

  // Spending is added up here from the vouchers, the same way the sheet's own formulas do it:
  // convert shekels at the fixed rate, keep only vouchers dated inside the month.
  const spent = new Map<string, number>();
  const checks: { voucher: string; note: string }[] = [];
  let vouchers = 0;
  let otherMonths = 0;
  const txHead = rowOf(tx, /^date$/i);
  for (let r = txHead + 1; r <= tx.rows; r++) {
    const date = tx.cells.get('A' + r);
    if (typeof date !== 'number') continue;
    vouchers++;
    const note = str(tx.cells.get('I' + r) ?? null);
    if (note) checks.push({ voucher: str(tx.cells.get('B' + r) ?? null), note });
    if (date < from || date > to) {
      otherMonths++;
      continue;
    }
    const amount = num(tx.cells.get('F' + r) ?? 0);
    const usd = str(tx.cells.get('G' + r) ?? null) === 'ILS' ? Math.round((amount / rate) * 100) / 100 : amount;
    const code = str(tx.cells.get('C' + r) ?? null);
    spent.set(code, (spent.get(code) ?? 0) + usd);
  }
  const head = rowOf(plan, /^code$/i);
  const lines: { name: string; budget: number; actual: number; variance: number; burn: number; flag: string }[] = [];
  for (let r = head + 1; r <= plan.rows; r++) {
    const code = str(plan.cells.get('A' + r) ?? null);
    if (!/^[A-Z]{3}$/.test(code)) continue;
    const planned = num(plan.cells.get('C' + r) ?? 0);
    const actual = spent.get(code) ?? 0;
    const burn = actual / planned;
    lines.push({
      name: str(plan.cells.get('B' + r) ?? null).replace(/\s*\(.*\)$/, ''),
      budget: planned,
      actual,
      variance: planned - actual,
      burn,
      flag: burn > 1 ? 'Over budget' : burn < 0.5 ? 'Under half spent' : '',
    });
  }
  const total = lines.reduce((t, l) => ({ budget: t.budget + l.budget, actual: t.actual + l.actual }), { budget: 0, actual: 0 });
  return {
    month: month(from),
    rate,
    lines,
    total: { ...total, variance: total.budget - total.actual, burn: total.actual / total.budget },
    vouchers,
    otherMonths,
    checks,
    downloads: downloads(download(FILE.budget, 'Budget workbook: settings, budget lines and vouchers')),
  };
}

/* ---------- 7. Patient register with entry rules ---------- */

function registerRules() {
  if (!has(dl(FILE.register))) return null;
  const sheet = sheetOf(register(), /^register$/i);
  if (!sheet) return null;
  const rules = new Map<string, string[]>();
  for (const v of sheet.validations) {
    const column = str(sheet.cells.get(v.cell.replace(/\d+/, '1')) ?? null).trim();
    if (!column) continue;
    const message = v.message.replace(/\.?$/, '.');
    rules.set(message, [...(rules.get(message) ?? []), column]);
  }
  const order = [...sheet.cells].filter(([ref]) => /^[A-Z]+1$/.test(ref)).map(([, v]) => str(v).trim());
  const list = [...rules]
    .map(([message, columns]) => ({ columns: columns.sort((a, b) => order.indexOf(a) - order.indexOf(b)), message }))
    .sort((a, b) => order.indexOf(a.columns[0]) - order.indexOf(b.columns[0]));
  const rows = records(sheet).length;
  return list.length ? { rules: list, rows, downloads: downloads(download(FILE.register, 'Clinic workbook: Register and lists sheets')) } : null;
}

/* ---------- 8. Letter in English and Arabic ---------- */

function letter() {
  if (!has(dl(FILE.letter))) return null;
  const doc = readDocx(dl(FILE.letter));
  const body = (p: Paragraph) => !/^(Portfolio note|ملاحظة)/.test(p.text.trim());
  const lines = (p: Paragraph) => p.text.split('\n').map((l) => l.split('\t').map((s) => s.trim()).filter(Boolean));
  const en = doc.paragraphs.filter((p) => !p.rtl && body(p)).map(lines);
  const ar = doc.paragraphs.filter((p) => p.rtl && body(p)).map(lines);
  return en.length && ar.length ? { en, ar, downloads: downloads(download(FILE.letter, 'The letter on letterhead, English and Arabic pages')) } : null;
}

/* ---------- 9. Patient exit survey: a KoboToolbox form (XLSForm) in English and Arabic ---------- */

export interface FormRow {
  kind: 'question' | 'group' | 'note';
  en: string;
  ar: string;
  /** When the question is asked, in plain words; empty when it is always asked. */
  when: string;
  /** What the form refuses, as the person typing would read it. */
  rule?: { en: string; ar: string };
  required: boolean;
}

/** Plain words for a condition whose own question would read badly inside a sentence. */
const PLAIN: Record<string, string> = {
  "${consent} = 'yes'": 'Only if the person agrees to answer',
  '${sam} = 1': 'Only if the child is counted as severely malnourished',
};

/** Turns an XLSForm condition into a sentence, using the form's own question and answer labels. */
function plainCondition(expr: string, labels: Map<string, string>, choiceLabel: (field: string, value: string) => string): string {
  const e = expr.trim();
  if (!e) return '';
  if (PLAIN[e]) return PLAIN[e];
  const q = (field: string) => `“${(labels.get(field) ?? field).replace(/\?$/, '')}”`;
  let m = e.match(/^\$\{(\w+)\}\s*=\s*'([^']+)'$/);
  if (m) return `Only if ${q(m[1])} is answered “${choiceLabel(m[1], m[2])}”`;
  const picks = [...e.matchAll(/selected\(\$\{(\w+)\},\s*'([^']+)'\)/g)];
  if (picks.length && picks.every((p) => p[1] === picks[0][1]) && /^(selected\([^)]*\)\s*(or\s*)?)+$/.test(e)) {
    const answers = picks.map((p) => `“${choiceLabel(p[1], p[2])}”`).join(' or ');
    return `Only if ${q(picks[0][1])} is answered ${answers}`;
  }
  return `Only if ${e}`;
}

function readForm(file: string) {
  const book = readWorkbook(file);
  const survey = sheetOf(book, /^survey$/i);
  const choices = sheetOf(book, /^choices$/i);
  if (!survey || !choices) return null;
  const rows = records(survey);
  const lists = records(choices);
  const typeOf = new Map(rows.map((r) => [str(r.name), str(r.type)]));
  const labels = new Map(rows.map((r) => [str(r.name), str(r['label::English (en)'])]));
  const choiceLabel = (field: string, value: string) => {
    const list = typeOf.get(field)?.split(/\s+/)[1];
    return str(lists.find((c) => str(c.list_name) === list && str(c.name) === value)?.['label::English (en)'] ?? value);
  };
  return { rows, lists, labels, choiceLabel };
}

/**
 * The form on KoboToolbox, once Osama has deployed it. Use the "View only" link from the project's Collect data
 * page, so visitors can open the real form but nothing they type is saved. Empty: no button.
 */
const SURVEY_LINK = '';

function survey() {
  if (!has(formFile(FILE.survey))) return null;
  const form = readForm(formFile(FILE.survey));
  if (!form) return null;
  const out: FormRow[] = [];
  let questions = 0;
  let rules = 0;
  let skips = 0;
  for (const r of form.rows) {
    const type = str(r.type).split(/\s+/)[0];
    const when = plainCondition(str(r.relevant), form.labels, form.choiceLabel);
    const en = str(r['label::English (en)']);
    const ar = str(r['label::Arabic (ar)']);
    if (type === 'begin_group') {
      out.push({ kind: 'group', en, ar, when, required: false });
      if (when) skips++;
    } else if (type === 'note') {
      // The notice that the form is fictional and the closing thanks are left out; notes the interviewer acts on stay in.
      if (when) out.push({ kind: 'note', en, ar, when, required: false });
    } else if (/^(select_one|select_multiple|integer|decimal|text|date)$/.test(type)) {
      questions++;
      if (when) skips++;
      const rule = str(r.constraint) ? { en: str(r['constraint_message::English (en)']), ar: str(r['constraint_message::Arabic (ar)']) } : undefined;
      if (rule) rules++;
      out.push({ kind: 'question', en, ar, when, rule, required: /^y/i.test(str(r.required)) });
    }
  }
  // Fields that would identify a person; the form asks for none of them.
  const identifying = form.rows.filter((r) => /name|phone|gps|geopoint|location|address/i.test(`${str(r.name)} ${str(r.type)}`)).length;
  const settings = sheetOf(readWorkbook(formFile(FILE.survey)), /^settings$/i);
  return {
    rows: out,
    questions,
    rules,
    skips,
    identifying,
    title: settings ? str(records(settings)[0]?.form_title) : '',
    live: SURVEY_LINK,
    downloads: downloads(download(FILE.survey, 'The form as an XLSForm, ready to upload to KoboToolbox', formFile)),
  };
}

/* ---------- 10. A broken screening form, fixed ---------- */

function screening() {
  if (!has(formFile(FILE.screeningBefore), formFile(FILE.screeningAfter))) return null;
  const book = readWorkbook(formFile(FILE.screeningAfter));
  const logSheet = sheetOf(book, /fix_?log/i);
  if (!logSheet) return null;
  const how: Record<string, string> = { 'kobo error': 'Kobo’s error check', testing: 'Testing', reading: 'Reading the rules' };
  const log = records(logSheet).map((r) => ({
    problem: str(r.Problem),
    fix: str(r.Fix),
    found: how[str(r['How I found it']).toLowerCase()] ?? str(r['How I found it']),
  }));
  const count = (found: string) => log.filter((l) => l.found === found).length;
  // The questions of the fixed form, for the count in the caption.
  const questions = records(sheetOf(book, /^survey$/i)!).filter((r) => /^(select_one|select_multiple|integer|decimal|text)\b/.test(str(r.type))).length;
  return {
    log,
    questions,
    byKobo: count('Kobo’s error check'),
    byTesting: count('Testing'),
    byReading: count('Reading the rules'),
    downloads: downloads(
      download(FILE.screeningBefore, 'The form as received, with the ten problems', formFile),
      download(FILE.screeningAfter, 'The fixed form, with the fix log on its own sheet', formFile),
    ),
  };
}

/* ---------- 11. Community feedback: ten messages sorted and routed ---------- */

/**
 * Osama's entries, word for word in samples/*.tsv. Shown with spelling and capitals corrected by an AI assistant:
 * every change is listed here, and nothing else in the entries is altered.
 */
const TIDY: Record<string, string> = {
  // Sent to
  'community officers': 'Community officers',
  'The designated focal point for handling staff miscoundcut': 'The designated focal point for handling staff misconduct',
  'Refer to project management and HR team': 'Project management and HR team',
  'refer to PSEA focal point': 'PSEA focal point',
  'Refer to field officers for the site and pharmacy team': 'Field officers for the site, and the pharmacy team',
  "log it in the MEAL system. Don't refer to team members": 'Logged in the MEAL system; not referred to team members',
  'refer to communication officers and CFM team': 'Communication officers and the feedback team',
  'refer to designated focal point that handles staff misconduct': 'The designated focal point who handles staff misconduct',
  // Respond within
  '24-48hrs': '24–48 hours',
  'same 24hrs': 'Same day (24 hours)',
  liberal: 'Flexible',
  '24-48 nout urgent': '24–48 hours, not urgent',
  // The flow
  'Operator or one on the desk': 'The operator, or whoever is on the desk',
  'logged digital in a register': 'Logged digitally in a register',
  'within 24 hrs': 'Within 24 hours',
  'its own register that is password-locked': 'Its own password-locked register',
  'an established sheet with specific columns keeping information minimal': 'A set sheet with fixed columns, keeping information to the minimum',
  '24hrs': '24 hours',
  'its own sheet locked away by passowrd': 'Its own sheet, locked with a password',
  'dropdown menu in excel column': 'A dropdown list in an Excel column',
  'be registered into its own seprate sheet': 'Registered on its own separate sheet',
  'specfic releent team member inoled with the C/F query': 'The team member involved in the complaint or feedback',
  'team mail or whatsapp for nonsesitie complaints': 'Team email or WhatsApp, for complaints that are not sensitive',
  '24 hrs': '24 hours',
  'sent to specfic designated focal point that handles them': 'Sent to the designated focal point who handles them',
  'communication officer': 'Communication officer',
  'hotline or sms…same channel they used': 'Hotline or SMS: the same channel they used',
  'reached out to if possible without any promise': 'Contacted if possible, without any promise',
  'Excel sheet and piot tables and SUMIFS and counts': 'Excel: pivot tables, SUMIFS and counts',
  'same proceedure but thru a safe collection system': 'The same procedure, through a safe collection system',
  // Channels
  'compliants mailbox': 'Complaints box',
  "ppl don't want to be seen putting in complaints": 'People don’t want to be seen putting in a complaint.',
  'PHONE Credits and network dropouts': 'Phone credit runs out and the network drops.',
  'desk office': 'Help desk at the clinic',
  'ppl tend to praise workers in front of them': 'People tend to praise the staff in front of them.',
};
const tidy = (s: string) => {
  const t = TIDY[s.trim()] ?? s.trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};
function tsvRows(name: string): Record<string, string>[] {
  const [head, ...body] = fs.readFileSync(src(name), 'utf8').trim().split(/\r?\n/).map((l) => l.split('\t'));
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

function triage() {
  if (!has(src(FILE.feedbackLog), src(FILE.feedbackFlow), src(FILE.feedbackChannels))) return null;
  const log = tsvRows(FILE.feedbackLog).map((r) => ({
    channel: r.channel,
    message: r.message,
    category: tidy(r.category.replace(/^Serious: /, '')),
    serious: /^Serious/i.test(r.category),
    sensitive: /^y/i.test(r.sensitive),
    to: tidy(r.referred_to),
    within: tidy(r.respond_within),
  }));
  const flow = tsvRows(FILE.feedbackFlow).map((r) => ({
    step: r.step.replace(/^\d+\s*/, ''),
    who: tidy(r.who),
    where: tidy(r.recorded_in),
    within: tidy(r.time_limit),
    sensitive: tidy(r.sensitive_track),
  }));
  const channels = tsvRows(FILE.feedbackChannels).map((r) => ({ channel: tidy(r.channel), weakness: tidy(r.weakness) }));
  const csv = feedbackCsv(log);
  return {
    log,
    flow,
    channels,
    sensitive: log.filter((l) => l.sensitive).length,
    csv,
    downloads: [{ href: `downloads/${FEEDBACK_CSV}`, label: 'The feedback log, as a spreadsheet file', kind: 'CSV', size: `${Math.max(1, Math.round(Buffer.byteLength(csv) / 1024))} KB` }],
  };
}

/** Served by src/pages/downloads/nabd-feedback-log_FICTIONAL.csv.ts, from the same rows as the page. */
export const FEEDBACK_CSV = 'nabd-feedback-log_FICTIONAL.csv';
function feedbackCsv(log: { channel: string; message: string; category: string; sensitive: boolean; to: string; within: string }[]) {
  const cell = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const head = ['No', 'Channel', 'What the person said (FICTIONAL)', 'Category', 'Sensitive', 'Sent to', 'Answer within'];
  const rows = log.map((l, i) => [String(i + 1), l.channel, l.message, l.category, l.sensitive ? 'Yes' : 'No', l.to, l.within]);
  // A byte-order mark, so Excel opens the file as UTF-8.
  return '﻿' + [head, ...rows].map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
}

/* ---------- the set ---------- */

export const data = {
  weekly: weekly(),
  monthly: monthly(),
  procurement: procurement(),
  filing: filing(),
  email: email(),
  budget: budget(),
  register: registerRules(),
  letter: letter(),
  survey: shown('survey') ? survey() : null,
  screening: shown('screening') ? screening() : null,
  triage: triage(),
};

export type SampleId = keyof typeof data;

/** Order: work done entirely by Osama first, then pieces finished with an AI assistant. */
const catalogue: { id: SampleId; title: string; short: string; tool: string; task: string; why: string; made: string }[] = [
  {
    id: 'weekly',
    short: 'Weekly reports, cleaned',
    title: 'Three weekly clinic reports, cleaned and merged',
    tool: 'Excel · Power Query',
    task: 'Two clinic teams send a patient list each week, each typed differently. The lists are merged into one clean table that refreshes when next week’s files arrive.',
    why: 'Weekly clinic reporting, before the figures go into a monthly or donor report.',
    made: 'Osama’s own work.',
  },
  {
    id: 'monthly',
    short: 'Monthly visits, counted twice',
    title: 'Monthly visits by site, sex and age group',
    tool: 'Excel · pivot table, formulas',
    task: 'The month’s consultations, counted in two ways from the same register to check the total.',
    why: 'Monthly and donor reports that ask for visits by sex and age.',
    made: 'Osama’s own work.',
  },
  {
    id: 'procurement',
    short: 'Purchase file',
    title: 'A purchase file, from three quotes to goods received',
    tool: 'Excel',
    task: 'A request for 200 boxes of paracetamol: compare the quotes, write the order, check the delivery and decide what to do with the invoice.',
    why: 'Buying medicines with donor funds, where the choice of supplier and the delivery must be on record.',
    made: 'Osama’s own work.',
  },
  {
    id: 'filing',
    short: 'Shared folder, filed',
    title: 'Ten badly named files, renamed and filed',
    tool: 'File management',
    task: 'A shared folder of scans, photos and “final FINAL v3” documents, put into dated names and a folder structure someone else can search.',
    why: 'Shared drives, staff handovers and audits.',
    made: 'Osama’s own work.',
  },
  {
    id: 'survey',
    short: 'Patient exit survey',
    title: 'A patient exit survey in English and Arabic, built for KoboToolbox',
    tool: 'KoboToolbox · XLSForm',
    task: 'A five-minute interview for patients leaving a mobile clinic, built as a phone form: consent first, questions that appear only when they apply, and answers the form refuses.',
    why: 'Patient satisfaction and accountability monitoring, collected on phones with KoboToolbox or ODK.',
    made: 'Osama’s own work.',
  },
  {
    id: 'screening',
    short: 'Nutrition screening form, fixed',
    title: 'A child nutrition screening form, found broken and fixed',
    tool: 'KoboToolbox · XLSForm',
    task: 'A form for measuring children’s arms (MUAC) arrived with ten problems. Some stopped it loading; others would have put children in the wrong programme. Each was found, fixed and logged.',
    why: 'Nutrition screening in clinics and camps, where a wrong cut-off sends a child to the wrong treatment.',
    made: 'To be confirmed.',
  },
  {
    id: 'triage',
    short: 'Community feedback, routed',
    title: 'Ten messages from the community, sorted and sent to the right person',
    tool: 'Feedback and complaints',
    task: 'Messages from the hotline, help desk and suggestion box, each given a category, a sensitivity, a person to act and a deadline. Then the route every message follows.',
    why: 'Feedback and complaints systems, where a report of abuse or fraud must reach the right person the same day.',
    made: 'Sorted and routed by Osama with no AI help. An AI assistant corrected the spelling for this page.',
  },
  {
    id: 'email',
    short: 'Donor email, reviewed',
    title: 'A donor email, reviewed before sending',
    tool: 'Word · track changes',
    task: 'A colleague’s draft update to a donor, reviewed for data protection, accuracy and tone.',
    why: 'Donor updates and any other message that leaves the office.',
    made: 'Reviewed by Osama. The final wording was polished with an AI assistant.',
  },
  {
    id: 'budget',
    short: 'Budget against spending',
    title: 'Budget against spending for one month',
    tool: 'Excel · formulas',
    task: 'One month of payment vouchers in two currencies, checked and added up against six budget lines.',
    why: 'Monthly finance checks, while an overspend can still be corrected.',
    made: 'Built by Osama. Final fixes with an AI assistant, listed below.',
  },
  {
    id: 'register',
    short: 'Patient register',
    title: 'A patient register that checks entries as they are typed',
    tool: 'Excel · data validation',
    task: 'A clinic register that refuses impossible entries and colours the ones that need a second look.',
    why: 'Registration desks and clinics where several people enter data.',
    made: 'Built by Osama. Two of the rules were written with an AI assistant, noted below.',
  },
  {
    id: 'letter',
    short: 'Letter to a camp committee',
    title: 'A formal letter in English and Arabic',
    tool: 'Word',
    task: 'A letter to a camp committee about a change of clinic day, written in both languages on the organisation’s letterhead.',
    why: 'Notices to communities when a service changes.',
    made: 'Written by Osama in both languages. Proofread with an AI assistant.',
  },
];

export const samples = catalogue.filter((s) => data[s.id]);

/** The form files offered for download, for the samples on this build only. */
export const servedForms = [
  { id: 'survey', name: FILE.survey },
  { id: 'screening', name: FILE.screeningBefore },
  { id: 'screening', name: FILE.screeningAfter },
]
  .filter((f) => shown(f.id) && has(formFile(f.name)))
  .map((f) => ({ name: f.name, file: formFile(f.name) }));
export const sample = (id: SampleId) => catalogue.find((s) => s.id === id)!;
/** The question still open about how a sample was made (dev builds and drafts only). */
export const pendingNote = (id: SampleId) => pending[id];

/** Where each sample sits in a clinic programme's work, for the strip at the top of the samples page. */
export const stages = [
  { name: 'Collect', line: 'Forms for clinics and camps', ids: ['survey', 'screening'] },
  { name: 'Register and clean', line: 'One correct record per visit', ids: ['register', 'weekly'] },
  { name: 'Count and report', line: 'Figures a donor can trust', ids: ['monthly', 'email'] },
  { name: 'Listen and respond', line: 'Feedback, complaints, notices', ids: ['triage', 'letter'] },
  { name: 'Run the office', line: 'Money, supplies and files', ids: ['procurement', 'budget', 'filing'] },
]
  .map((st) => ({ ...st, items: samples.filter((s) => st.ids.includes(s.id)) }))
  .filter((st) => st.items.length > 0);
