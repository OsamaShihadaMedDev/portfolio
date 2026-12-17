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

const INK = '#131b24';
const PAPER = '#fbfcfd';
const GREEN = '#1f6b4f';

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

const font = pathToFileURL(path.join(root, 'node_modules/@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2')).href;
const photoFile = ['jpg', 'jpeg', 'png', 'webp'].map((x) => path.join(root, 'src/assets', `photo.${x}`)).find((p) => fs.existsSync(p));
const photo = photoFile ? pathToFileURL(photoFile).href : '';
const site = 'osama-shihada.vercel.app';
const card = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: 'Public Sans'; src: url(${font}) format('woff2-variations'); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; background: ${PAPER}; font-family: 'Public Sans', sans-serif; color: ${INK}; overflow: hidden; }
.text { position: absolute; left: 80px; top: 84px; width: ${photo ? 700 : 1040}px; }
h1 { font-size: 100px; font-weight: 650; line-height: 1; letter-spacing: -0.03em; }
.role { margin-top: 26px; font-size: 36px; font-weight: 500; color: ${GREEN}; line-height: 1.3; }
.rule { position: absolute; left: 80px; right: 80px; bottom: 112px; height: 3px; background: ${INK}; }
.foot { position: absolute; left: 80px; right: 80px; bottom: 50px; display: flex; justify-content: space-between; font-size: 27px; color: #3b4652; }
.photo { position: absolute; right: 80px; top: 70px; width: 296px; height: 370px; object-fit: cover; object-position: 50% 30%; }
</style>
<div class="text">
  <h1>${profile.name.replace(' ', '<br>')}</h1>
  <p class="role">${profile.title}<br>${profile.focus}</p>
</div>
${photo ? `<img class="photo" src="${photo}" alt="">` : ''}
<div class="rule"></div>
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
