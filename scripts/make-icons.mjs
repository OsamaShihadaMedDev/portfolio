// Builds the favicon set and the link-preview card into public/.
//
//   node scripts/make-icons.mjs
//
// favicon.svg is the source drawing: a report masthead (navy sheet, white band, ruled lines).
// The PNG/ICO sizes are rendered from it with sharp. The preview card (og.png, 1200×630) is an HTML page set
// in the site's own font, photographed by headless Chrome. Re-run after changing the name, role or address.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { profile } from '../src/data/profile.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f) => path.join(root, 'public', f);

/* ---------- favicon ---------- */

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">
<rect width="32" height="32" fill="#14263a"/>
<rect x="6" y="6" width="20" height="5" fill="#ffffff"/>
<rect x="6" y="15" width="20" height="2" fill="#ffffff"/>
<rect x="6" y="20" width="15" height="2" fill="#ffffff"/>
<rect x="6" y="25" width="9" height="2" fill="#6fa8e0"/>
</svg>
`;
fs.writeFileSync(pub('favicon.svg'), svg);

const png = (size) => sharp(Buffer.from(svg), { density: Math.max(72, (72 * size) / 32) }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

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
      theme_color: '#14263a',
      background_color: '#fbfbf9',
      display: 'browser',
    },
    null,
    2,
  ) + '\n',
);
console.log('icons    favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest');

/* ---------- link-preview card ---------- */

const font = pathToFileURL(path.join(root, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2')).href;
const site = 'osama-shihada.vercel.app';
const card = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Archivo; src: url(${font}) format('woff2-variations'); font-weight: 100 900; font-stretch: 62% 125%; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; background: #fbfbf9; font-family: Archivo, sans-serif; font-variant-numeric: tabular-nums; }
.sheet { position: absolute; inset: 44px; background: #fff; border: 1px solid #cfd7df; padding: 64px 64px 52px; display: flex; flex-direction: column; }
.sheet::before { content: ''; position: absolute; inset: -1px -1px auto; height: 12px; background: #14263a; }
h1 { font-size: 132px; font-weight: 800; font-stretch: 66%; line-height: .88; letter-spacing: -0.015em; color: #14263a; }
.role { margin-top: 26px; font-size: 40px; font-weight: 600; font-stretch: 85%; color: #1d5c9e; }
.foot { margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; padding-top: 22px; border-top: 2px solid #14263a; font-size: 27px; font-stretch: 88%; color: #3b4957; font-weight: 550; }
.foot b { color: #14263a; font-weight: 700; }
</style>
<div class="sheet">
  <h1>${profile.name}</h1>
  <p class="role">${profile.title} · ${profile.focus}</p>
  <div class="foot"><span>Gaza · Arabic and English (C1) · ${profile.availability}</span><b>${site}</b></div>
</div>`;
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
