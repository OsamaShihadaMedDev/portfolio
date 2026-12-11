// Build-time readers for the files in /samples. They run only in page frontmatter (Node),
// so nothing here ships to the browser. No dependencies: .xlsx, .docx and .zip are all zip archives.
import fs from 'node:fs';
import zlib from 'node:zlib';

/* ---------- zip ---------- */

export type Archive = Map<string, () => Buffer>;

export function unzip(file: string): Archive {
  const b = fs.readFileSync(file);
  let end = b.length - 22;
  while (end >= 0 && b.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error(`Not a zip archive: ${file}`);
  const count = b.readUInt16LE(end + 10);
  let p = b.readUInt32LE(end + 16);
  const out: Archive = new Map();
  for (let i = 0; i < count; i++) {
    const flags = b.readUInt16LE(p + 8);
    const method = b.readUInt16LE(p + 10);
    const size = b.readUInt32LE(p + 20);
    const nameLen = b.readUInt16LE(p + 28);
    const extraLen = b.readUInt16LE(p + 30);
    const commentLen = b.readUInt16LE(p + 32);
    const local = b.readUInt32LE(p + 42);
    const raw = b.subarray(p + 46, p + 46 + nameLen);
    // Bit 11 = UTF-8 names. Older zips use CP437; these are ASCII in practice, so latin1 is close enough.
    const name = raw.toString(flags & 0x800 ? 'utf8' : 'latin1');
    const start = local + 30 + b.readUInt16LE(local + 26) + b.readUInt16LE(local + 28);
    const data = b.subarray(start, start + size);
    out.set(name, () => (method === 0 ? Buffer.from(data) : zlib.inflateRawSync(data)));
    p += 46 + nameLen + extraLen + commentLen;
  }
  return out;
}

/** Write a zip archive (deflate) from [path, bytes] pairs, in order. Just enough for .docx and .xlsx files. */
export function zip(entries: [string, Buffer | string][]): Buffer {
  const locals: Buffer[] = [];
  const central: Buffer[] = [];
  let offset = 0;
  for (const [name, content] of entries) {
    const data = typeof content === 'string' ? Buffer.from(content, 'utf8') : content;
    const nameBuf = Buffer.from(name, 'utf8');
    const isDir = name.endsWith('/');
    const body = isDir ? Buffer.alloc(0) : zlib.deflateRawSync(data, { level: 9 });
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50, 0);
    head.writeUInt16LE(20, 4);
    head.writeUInt16LE(0x0800, 6); // UTF-8 names
    head.writeUInt16LE(isDir ? 0 : 8, 8);
    head.writeUInt16LE(0, 10);
    head.writeUInt16LE(0x21, 12); // 1 Jan 1980
    head.writeUInt32LE(isDir ? 0 : zlib.crc32(data), 14);
    head.writeUInt32LE(body.length, 18);
    head.writeUInt32LE(isDir ? 0 : data.length, 22);
    head.writeUInt16LE(nameBuf.length, 26);
    locals.push(head, nameBuf, body);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0);
    c.writeUInt16LE(20, 4);
    c.writeUInt16LE(20, 6);
    head.copy(c, 8, 6, 30); // flags … name length
    c.writeUInt32LE(isDir ? 0x10 : 0, 38);
    c.writeUInt32LE(offset, 42);
    central.push(c, nameBuf);
    offset += 30 + nameBuf.length + body.length;
  }
  const dir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, dir, end]);
}

/** File and folder paths inside a zip (folders end with "/"). */
export function zipEntries(file: string): string[] {
  return [...unzip(file).keys()];
}

const text = (a: Archive, name: string): string | undefined => a.get(name)?.().toString('utf8');

const decode = (s: string): string =>
  s
    .replace(/_x([0-9A-Fa-f]{4})_/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9A-Fa-f]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&amp;/g, '&');

const attr = (tag: string, name: string): string | undefined => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];

/* ---------- xlsx ---------- */

export type Cell = string | number | boolean | null;

export interface Sheet {
  name: string;
  cells: Map<string, Cell>;
  formulas: Map<string, string>;
  /** Data-validation rules: the first cell they apply to and the message Excel shows when an entry breaks them. */
  validations: { cell: string; type: string; message: string }[];
  rows: number;
  cols: number;
}

export const colIndex = (letters: string): number => [...letters].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);

export const colName = (n: number): string => {
  let s = '';
  for (; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
};

export function readWorkbook(file: string): Sheet[] {
  const a = unzip(file);
  const shared: string[] = [];
  const ss = text(a, 'xl/sharedStrings.xml');
  if (ss) {
    for (const m of ss.matchAll(/<si>([\s\S]*?)<\/si>/g)) {
      const runs = m[1].replace(/<rPh>[\s\S]*?<\/rPh>/g, '').matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g);
      shared.push(decode([...runs].map((t) => t[1]).join('')));
    }
  }
  const wb = text(a, 'xl/workbook.xml') ?? '';
  const rels = text(a, 'xl/_rels/workbook.xml.rels') ?? '';
  const target = new Map<string, string>();
  for (const m of rels.matchAll(/<Relationship\b[^>]*>/g)) target.set(attr(m[0], 'Id') ?? '', attr(m[0], 'Target') ?? '');

  const sheets: Sheet[] = [];
  for (const m of wb.matchAll(/<sheet\b[^>]*>/g)) {
    const t = target.get(attr(m[0], 'r:id') ?? '') ?? '';
    const xml = text(a, t.startsWith('/') ? t.slice(1) : `xl/${t}`);
    if (!xml) continue;
    const sheet: Sheet = { name: decode(attr(m[0], 'name') ?? ''), cells: new Map(), formulas: new Map(), validations: [], rows: 0, cols: 0 };
    for (const v of xml.matchAll(/<dataValidation\b([^>]*)>/g)) {
      const message = decode(attr(v[1], 'error') ?? '');
      // One rule can cover several ranges ("I2:I1048576 K2:K1048576"): record the first cell of each.
      for (const range of (attr(v[1], 'sqref') ?? '').split(' ')) {
        const cell = range.split(':')[0];
        if (cell && message) sheet.validations.push({ cell, type: attr(v[1], 'type') ?? '', message });
      }
    }
    for (const c of xml.matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const ref = attr(c[1], 'r');
      if (!ref) continue;
      const type = attr(c[1], 't');
      const body = c[2] ?? '';
      const f = body.match(/<f\b[^>]*?(?:\/>|>([\s\S]*?)<\/f>)/);
      if (f?.[1]) sheet.formulas.set(ref, decode(f[1]));
      const v = body.match(/<v>([\s\S]*?)<\/v>/)?.[1];
      let value: Cell = null;
      if (type === 'inlineStr') value = decode([...body.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((q) => q[1]).join(''));
      else if (v === undefined) value = null;
      else if (type === 's') value = shared[+v] ?? '';
      else if (type === 'str' || type === 'e') value = decode(v);
      else if (type === 'b') value = v === '1';
      else value = Number(v);
      if (value === null || value === '') continue;
      sheet.cells.set(ref, value);
      const [, letters, digits] = ref.match(/^([A-Z]+)(\d+)$/) ?? [];
      sheet.rows = Math.max(sheet.rows, +digits);
      sheet.cols = Math.max(sheet.cols, colIndex(letters));
    }
    sheets.push(sheet);
  }
  return sheets;
}

/** A rectangular block such as "A5:D15" as rows of cells; empty cells are null. */
export function grid(sheet: Sheet, ref: string): Cell[][] {
  const m = ref.match(/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/);
  if (!m) throw new Error(`Bad range: ${ref}`);
  const [c1, r1, c2, r2] = [colIndex(m[1]), +m[2], colIndex(m[3]), +m[4]];
  const out: Cell[][] = [];
  for (let r = r1; r <= r2; r++) {
    const row: Cell[] = [];
    for (let c = c1; c <= c2; c++) row.push(sheet.cells.get(colName(c) + r) ?? null);
    out.push(row);
  }
  return out;
}

/** Rows below a header row, keyed by the (trimmed) header text. Stops at the sheet's last row. */
export function records(sheet: Sheet, headerRow = 1, firstCol = 1, lastCol = sheet.cols): Record<string, Cell>[] {
  const heads: string[] = [];
  for (let c = firstCol; c <= lastCol; c++) heads.push(String(sheet.cells.get(colName(c) + headerRow) ?? '').trim());
  const out: Record<string, Cell>[] = [];
  for (let r = headerRow + 1; r <= sheet.rows; r++) {
    const rec: Record<string, Cell> = {};
    let any = false;
    heads.forEach((h, i) => {
      const v = sheet.cells.get(colName(firstCol + i) + r) ?? null;
      if (v !== null) any = true;
      if (h) rec[h] = v;
    });
    if (any) out.push(rec);
  }
  return out;
}

/** Excel stores dates as day counts. 46328 is 2 November 2026. */
export const fromSerial = (n: number): Date => new Date(Date.UTC(1899, 11, 30) + Math.round(n) * 86_400_000);

/* ---------- docx ---------- */

export interface Run {
  text: string;
  change?: 'ins' | 'del';
}
export interface Paragraph {
  runs: Run[];
  text: string; // the text as it stands after accepting changes
  rtl: boolean;
  style?: string;
}

function paragraphs(xml: string): Paragraph[] {
  const out: Paragraph[] = [];
  for (const p of xml.matchAll(/<w:p\b[^>]*>([\s\S]*?)<\/w:p>/g)) {
    const runs: Run[] = [];
    // Walk the paragraph in order, tracking whether we are inside an insertion or a deletion.
    let change: Run['change'];
    for (const t of p[1].matchAll(/<w:(ins|del)\b[^>]*>|<\/w:(ins|del)>|<w:(t|delText)\b[^>]*>([\s\S]*?)<\/w:(?:t|delText)>|<w:(tab|br)\b[^>]*\/>/g)) {
      if (t[1]) change = t[1] as Run['change'];
      else if (t[2]) change = undefined;
      else if (t[5]) runs.push({ text: t[5] === 'tab' ? '\t' : '\n', change });
      else if (t[4]) {
        const s = decode(t[4]);
        const last = runs.at(-1);
        if (last && last.change === change) last.text += s;
        else runs.push({ text: s, change });
      }
    }
    const kept = runs
      .filter((r) => r.change !== 'del')
      .map((r) => r.text)
      .join('');
    if (!runs.some((r) => r.text.trim())) continue;
    out.push({
      runs,
      text: kept,
      rtl: /<w:bidi\b(?![^>]*w:val="(?:0|false)")/.test(p[1]) || /[؀-ۿ]/.test(kept.slice(0, 40)),
      style: p[1].match(/<w:pStyle w:val="([^"]+)"/)?.[1],
    });
  }
  return out;
}

export interface Doc {
  paragraphs: Paragraph[];
  comments: { author: string; text: string }[];
  insertions: number;
  deletions: number;
}

export function readDocx(file: string): Doc {
  const a = unzip(file);
  const body = text(a, 'word/document.xml') ?? '';
  const cx = text(a, 'word/comments.xml') ?? '';
  const comments = [...cx.matchAll(/<w:comment\b([^>]*)>([\s\S]*?)<\/w:comment>/g)].map((m) => ({
    author: decode(attr(m[1], 'w:author') ?? ''),
    text: paragraphs(m[2])
      .map((p) => p.text)
      .join(' ')
      .trim(),
  }));
  return {
    paragraphs: paragraphs(body),
    comments,
    insertions: (body.match(/<w:ins\b/g) ?? []).length,
    deletions: (body.match(/<w:del\b/g) ?? []).length,
  };
}
