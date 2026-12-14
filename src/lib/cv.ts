// One CV, three outputs: the /cv/ page reads profile.ts directly; the Word and plain-text files are
// built here from the same data, in the order applicant-tracking systems expect:
// contact, summary, skills, experience, education, awards, certifications, languages, references.
import { profile, experience, skills, education, languages, credentials, awards, references } from '../data/profile.ts';
import { zip } from './office.ts';

type Block =
  | { kind: 'name' | 'role' | 'contact' | 'heading' | 'para' | 'bullet'; text: string }
  | { kind: 'entry'; title: string; place: string; period: string }
  | { kind: 'labelled'; label: string; text: string };

/** Experience groups become standard headings: "Research" → "Research experience". */
const groupHeading = (title: string) => (/experience$/i.test(title) ? title : `${title} experience`);

export function cvBlocks(siteUrl: string): Block[] {
  const site = siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const b: Block[] = [
    { kind: 'name', text: profile.name },
    { kind: 'role', text: `${profile.title} | ${profile.focus}` },
    { kind: 'contact', text: [profile.location, profile.email, profile.linkedinLabel, site].join(' | ') },
    { kind: 'contact', text: `Availability: ${profile.availability}` },
    { kind: 'heading', text: 'Summary' },
    { kind: 'para', text: profile.pitch },
    { kind: 'heading', text: 'Skills' },
    ...skills.map((s): Block => ({ kind: 'labelled', label: s.area, text: s.items.map((i) => i.name).join('; ') })),
  ];
  for (const g of experience) {
    b.push({ kind: 'heading', text: groupHeading(g.title) });
    for (const e of g.entries) {
      b.push({ kind: 'entry', title: e.role, place: [e.org, e.place].filter(Boolean).join(', '), period: e.period });
      for (const p of e.points) b.push({ kind: 'bullet', text: p });
    }
  }
  b.push({ kind: 'heading', text: 'Education' });
  for (const e of education) {
    b.push({ kind: 'entry', title: e.degree, place: e.org, period: e.period });
    if (e.note) b.push({ kind: 'bullet', text: e.note });
  }
  b.push({ kind: 'heading', text: 'Awards' });
  for (const a of awards) b.push({ kind: 'bullet', text: `${[a.name, a.issuer, a.date].filter(Boolean).join(', ')}. ${a.detail}` });
  b.push({ kind: 'heading', text: 'Certifications' });
  for (const c of credentials)
    b.push({ kind: 'bullet', text: [c.name, c.issuer, c.date].filter(Boolean).join(', ') + (c.url ? ` (verify: ${c.url})` : '') });
  b.push({ kind: 'heading', text: 'Languages' });
  for (const l of languages) b.push({ kind: 'labelled', label: l.name, text: l.level });
  b.push({ kind: 'heading', text: 'References' });
  for (const r of references) b.push({ kind: 'labelled', label: r.name, text: r.role });
  b.push({ kind: 'para', text: 'Contact details on request.' });
  b.push({ kind: 'heading', text: 'Portfolio' });
  b.push({ kind: 'para', text: `NGO work samples with downloadable files, StudyBuddy AI case study and health tools: ${siteUrl}` });
  return b;
}

/* ---------- plain text: for application forms that ask you to paste a CV ---------- */

export function cvText(siteUrl: string): string {
  const lines: string[] = [];
  for (const x of cvBlocks(siteUrl)) {
    if (x.kind === 'name') lines.push(x.text.toUpperCase());
    else if (x.kind === 'role' || x.kind === 'contact') lines.push(x.text);
    else if (x.kind === 'heading') lines.push('', x.text.toUpperCase());
    else if (x.kind === 'para') lines.push(x.text);
    else if (x.kind === 'bullet') lines.push(`- ${x.text}`);
    else if (x.kind === 'labelled') lines.push(`${x.label}: ${x.text}`);
    else if (x.kind === 'entry') lines.push('', `${x.title}, ${x.place} (${x.period})`);
  }
  // The byte-order mark makes Notepad and older editors read the dashes and accents as UTF-8.
  return '﻿' + lines.join('\r\n').replace(/(\r\n){3,}/g, '\r\n\r\n') + '\r\n';
}

/* ---------- Word: one column, real headings, Calibri, no tables or text boxes ---------- */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const run = (text: string, rPr = '') => `<w:r>${rPr ? `<w:rPr>${rPr}</w:rPr>` : ''}<w:t xml:space="preserve">${esc(text)}</w:t></w:r>`;
const para = (body: string, pPr = '') => `<w:p>${pPr ? `<w:pPr>${pPr}</w:pPr>` : ''}${body}</w:p>`;
const RIGHT_TAB = 9638; // A4 width minus 2 cm margins, in twentieths of a point

function documentXml(blocks: Block[]): string {
  const body = blocks
    .map((x) => {
      switch (x.kind) {
        case 'name':
          return para(run(x.text), '<w:pStyle w:val="Title"/>');
        case 'role':
          return para(run(x.text, '<w:b/><w:color w:val="1D5C9E"/>'), '<w:spacing w:after="40"/>');
        case 'contact':
          return para(run(x.text, '<w:sz w:val="19"/>'), '<w:spacing w:after="0"/>');
        case 'heading':
          return para(run(x.text), '<w:pStyle w:val="Heading1"/>');
        case 'para':
          return para(run(x.text));
        case 'bullet':
          return para(run(`•\t${x.text}`), '<w:tabs><w:tab w:val="left" w:pos="284"/></w:tabs><w:spacing w:after="20"/><w:ind w:left="284" w:hanging="284"/>');
        case 'labelled':
          return para(run(`${x.label}: `, '<w:b/>') + run(x.text), '<w:spacing w:after="40"/>');
        case 'entry':
          return para(
            run(x.title, '<w:b/>') + run(`, ${x.place}`) + `<w:r><w:tab/></w:r>` + run(x.period, '<w:color w:val="56636F"/>'),
            `<w:keepNext/><w:tabs><w:tab w:val="right" w:pos="${RIGHT_TAB}"/></w:tabs><w:spacing w:before="120" w:after="20"/>`,
          );
      }
    })
    .join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`;
}

const STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/><w:sz w:val="21"/><w:szCs w:val="21"/><w:lang w:val="en-GB"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="40"/></w:pPr><w:rPr><w:b/><w:color w:val="14263A"/><w:sz w:val="44"/><w:szCs w:val="44"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="80"/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="14263A"/></w:pBdr><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:color w:val="14263A"/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:style>
</w:styles>`;

export function cvDocx(siteUrl: string, updated: string): Buffer {
  const name = esc(profile.name);
  return zip([
    [
      '[Content_Types].xml',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`,
    ],
    [
      '_rels/.rels',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`,
    ],
    [
      'word/_rels/document.xml.rels',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    ],
    ['word/document.xml', documentXml(cvBlocks(siteUrl))],
    ['word/styles.xml', STYLES],
    [
      'docProps/core.xml',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>CV – ${name}</dc:title><dc:creator>${name}</dc:creator><cp:lastModifiedBy>${name}</cp:lastModifiedBy><dcterms:created xsi:type="dcterms:W3CDTF">${updated}T00:00:00Z</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${updated}T00:00:00Z</dcterms:modified></cp:coreProperties>`,
    ],
  ]);
}

export const CV_FILE = 'Osama-Shihada-CV';
