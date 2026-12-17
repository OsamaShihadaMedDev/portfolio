// Builds the favicon set, the header mark and the link-preview card.
//
//   node scripts/make-icons.mjs [icon]
//
// icon is one of the Health Icons (healthicons.org, public domain, CC0) kept in scripts/icons/:
// medical-records (default), heart-cardiogram, stethoscope, cardiogram, integrated-data_and_research.
// It is drawn white on an ink tile. The same glyph goes to src/assets/mark.svg, which the site header shows.
// The PNG/ICO sizes are rendered with sharp. The preview card (og.png, 1200×630) is an HTML page set
// in the site's own font, photographed by headless Chrome. Re-run after changing the icon, name, role or address.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { profile } from '../src/data/profile.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f) => path.join(root, 'public', f);

const INK = '#23262b';
const PAPER = '#f3f1ea';
const CARD = '#fbfaf6';
const RULE = '#cfdbec';
const RED = '#c0463a';

/* ---------- favicon and header mark ---------- */

const icon = process.argv[2] ?? 'medical-records';
const source = fs.readFileSync(path.join(root, 'scripts/icons', `${icon}.svg`), 'utf8');
const glyph = source.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();

// The header mark: the glyph alone, coloured by the page (currentColor), on a tile the page draws.
fs.writeFileSync(
  path.join(root, 'src/assets/mark.svg'),
  `<!-- "${icon}" from Health Icons (healthicons.org), public domain (CC0). -->\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">${glyph}</svg>\n`,
);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="#ffffff">
<rect width="64" height="64" fill="${INK}"/>
<g transform="translate(6 6) scale(1.0833)">${glyph}</g>
</svg>
`;
fs.writeFileSync(pub('favicon.svg'), svg);

const png = (size) => sharp(Buffer.from(svg), { density: Math.max(72, (72 * size) / 64) }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

await sharp(await png(180)).toFile(pub('apple-touch-icon.png'));
await sharp(await png(192)).toFile(pub('icon-192.png'));
await sharp(await png(512)).toFile(pub('icon-512.png'));

// favicon.ico holding one 32×32 PNG (an ICO may embed PNG data directly).
const p32 = await png(32);
const ico = Buffer.alloc(22);
ico.writeUInt16LE(0, 0); // reserved
ico.writeUInt16LE(1, 2); // type: icon
ico.writeUInt16LE(1, 4); // one image
ico.writeUInt8(32, 6); // width
ico.writeUInt8(32, 7); // height
ico.writeUInt8(0, 8); // palette
ico.writeUInt8(0, 9); // reserved
ico.writeUInt16LE(1, 10); // colour planes
ico.writeUInt16LE(32, 12); // bits per pixel
ico.writeUInt32LE(p32.length, 14); // image size
ico.writeUInt32LE(22, 18); // offset
fs.writeFileSync(pub('favicon.ico'), Buffer.concat([ico, p32]));

fs.writeFileSync(
  pub('site.webmanifest'),
  JSON.stringify(
    {
      name: `${profile.name} · ${profile.title}`,
      short_name: profile.name,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: INK,
      background_color: PAPER,
      display: 'browser',
    },
    null,
    2,
  ) + '\n',
);
console.log('icons    favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest');

/* ---------- link-preview card ---------- */

const fontFile = (p) => pathToFileURL(path.join(root, 'node_modules', p)).href;
const typed = fontFile('@fontsource/courier-prime/files/courier-prime-latin-700-normal.woff2');
const book = fontFile('@fontsource-variable/literata/files/literata-latin-wght-normal.woff2');
const photoFile = ['jpg', 'jpeg', 'png', 'webp'].map((x) => path.join(root, 'src/assets', `photo.${x}`)).find((p) => fs.existsSync(p));
const photo = photoFile ? pathToFileURL(photoFile).href : '';
const site = 'osama-shihada.vercel.app';
// The site's own world: a ruled record card, the name typed on a red heading line, the photo clipped on.
const card = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: 'Courier Prime'; src: url(${typed}) format('woff2'); font-weight: 700; }
@font-face { font-family: 'Literata'; src: url(${book}) format('woff2-variations'); font-weight: 200 900; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; color: ${INK}; font-family: 'Literata', serif; }
body { background: ${CARD} repeating-linear-gradient(to bottom, transparent 0 51px, ${RULE} 51px 53px) 0 22px / 100% 53px; }
.text { position: absolute; left: 80px; top: 78px; width: ${photo ? 700 : 1040}px; }
h1 { font-family: 'Courier Prime', monospace; font-weight: 700; font-size: 92px; line-height: 1.02; padding-bottom: 18px; border-bottom: 3px solid ${RED}; }
.role { margin-top: 26px; font-size: 35px; font-weight: 450; line-height: 1.5; }
.foot { position: absolute; left: 80px; right: 80px; bottom: 46px; display: flex; justify-content: space-between; font-family: 'Courier Prime', monospace; font-weight: 700; font-size: 25px; color: #43464c; }
.print { position: absolute; right: 84px; top: 66px; padding: 12px 12px 40px; background: #fff; border: 1px solid #d9d6cd; transform: rotate(1.4deg); }
.photo { display: block; width: 272px; height: 340px; object-fit: cover; object-position: 50% 30%; }
.clip { position: absolute; left: 34px; top: -40px; width: 28px; transform: rotate(-4deg); }
</style>
<div class="text">
  <h1>${profile.name.replace(' ', '<br>')}</h1>
  <p class="role">${profile.title}<br>${profile.focus}</p>
</div>
${photo ? `<div class="print"><img class="photo" src="${photo}" alt=""><svg class="clip" viewBox="0 0 28 72"><path d="M9 52V14a5 5 0 0 1 10 0v44a8 8 0 0 1-16 0V10a11 11 0 0 1 22 0v40" fill="none" stroke="#8a8f96" stroke-width="2.6" stroke-linecap="round"/></svg></div>` : ''}
<p class="foot"><span>${profile.availability} · ${profile.location}</span><span>${site}</span></p>`;
const tmp = path.join(root, 'node_modules', '.cache', 'og-card');
fs.mkdirSync(tmp, { recursive: true });
fs.writeFileSync(path.join(tmp, 'card.html'), card);
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((c) => fs.existsSync(c));
if (!chrome) throw new Error('Chrome not found: the preview card needs headless Chrome.');
execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  `--user-data-dir=${path.join(tmp, 'profile')}`,
  '--window-size=1200,630',
  '--virtual-time-budget=3000',
  `--screenshot=${path.join(tmp, 'card.png')}`,
  pathToFileURL(path.join(tmp, 'card.html')).href,
]);
await sharp(path.join(tmp, 'card.png')).resize(1200, 630).png({ compressionLevel: 9, palette: true, quality: 95 }).toFile(pub('og.png'));
console.log('card     og.png (1200×630)');
