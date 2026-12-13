// Builds the favicon set and the link-preview card into public/.
//
//   node scripts/make-icons.mjs
//
// favicon.svg is the source drawing: the "heart-cardiogram" icon from Health Icons (healthicons.org, public domain, CC0),
// in coral on a night-blue tile.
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

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="15" fill="#10293a"/>
<path transform="translate(6 6) scale(1.0833)" fill="#ff6a4d" d="M9 19.0345C9 13.3091 12.8117 8 18.0312 8C21.6533 8 24.341 10.382 26 13.7611C27.6589 10.3822 30.3466 8 33.9688 8C39.1889 8 43 13.31 43 19.0345C43 31.2888 26 40 26 40C26 40 14.5487 34.4872 10.4431 25.4444H20.5848L22.1968 22.5788L24.0797 29.1692L28.4891 23.5H34V21.5H27.5109L24.9203 24.8308L22.8032 17.4212L19.4152 23.4444H9.67984C9.89182 24.1288 10.1486 24.7957 10.4431 25.4444L6 25.4443V23.4443L9.67984 23.4444C9.24643 22.0453 9 20.5731 9 19.0345Z"/>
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
      theme_color: '#10293a',
      background_color: '#f6fbfb',
      display: 'browser',
    },
    null,
    2,
  ) + '\n',
);
console.log('icons    favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest');

/* ---------- link-preview card ---------- */

const font = pathToFileURL(path.join(root, 'node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2')).href;
const photoFile = ['jpg', 'jpeg', 'png', 'webp'].map((x) => path.join(root, 'src/assets', `photo.${x}`)).find((p) => fs.existsSync(p));
const photo = photoFile ? pathToFileURL(photoFile).href : '';
const site = 'osama-shihada.vercel.app';
const ecg = 'M0 40H170c6 0 8-8 14-8s8 8 14 8h28l8 6 12-40 12 52 8-18h34c10 0 14-14 26-14s16 14 26 14h288';
const card = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Figtree; src: url(${font}) format('woff2-variations'); font-weight: 300 900; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; background: #f6fbfb; font-family: Figtree, sans-serif; color: #10222f; overflow: hidden; }
.text { position: absolute; left: 72px; top: 72px; width: ${photo ? 640 : 1050}px; }
.status { display: inline-flex; align-items: center; gap: 12px; padding: 8px 22px 8px 16px; border-radius: 999px; background: #fbe6e0; color: #b23d23; font-size: 26px; font-weight: 600; }
.status i { width: 13px; height: 13px; border-radius: 50%; background: #e2604a; }
h1 { margin-top: 30px; font-size: 112px; font-weight: 700; line-height: .95; letter-spacing: -0.035em; }
svg { display: block; width: 560px; height: 56px; margin: 12px 0 10px; }
svg path { fill: none; stroke: #e2604a; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.role { font-size: 36px; font-weight: 600; color: #0b6e6a; line-height: 1.25; }
.site { position: absolute; left: 72px; bottom: 52px; font-size: 26px; font-weight: 500; color: #3a4d5c; }
.photo { position: absolute; right: 90px; top: 70px; width: 360px; height: 470px; }
.photo::before { content: ''; position: absolute; inset: 22px -22px -22px 22px; border-radius: 34px; background: #0b7a76; transform: rotate(4deg); }
.photo img { position: relative; width: 100%; height: 100%; object-fit: cover; object-position: 48% 30%; border-radius: 34px; }
</style>
<div class="text">
  <span class="status"><i></i>${profile.availability} · Gaza</span>
  <h1>${profile.name.replace(' ', '<br>')}</h1>
  <svg viewBox="0 0 640 64" preserveAspectRatio="none"><path d="${ecg}"/></svg>
  <p class="role">${profile.title}<br>${profile.focus}</p>
</div>
<p class="site">${site}</p>
${photo ? `<div class="photo"><img src="${photo}" alt=""></div>` : ''}`;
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
