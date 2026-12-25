// Prints the CV and the one-page summary to PDF with the Chrome on this computer, for the download buttons:
//   public/Osama-Shihada-CV.pdf         from cv/
//   public/Osama-Shihada-portfolio.pdf  from one-page/
//
// Usage: node scripts/make-pdfs.mjs            (builds the live version of the site first, without drafts)
//        node scripts/make-pdfs.mjs --no-build  (prints the dist/ folder as it is)
// Set CHROME to Chrome's path if it is not found. Run it after any change to the CV facts, then commit the two PDFs.
// The PDFs carry no browser header or footer (date, address, page numbers), and their links point at the live site.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const pages = [
  { page: 'cv/', file: 'Osama-Shihada-CV.pdf' },
  { page: 'one-page/', file: 'Osama-Shihada-portfolio.pdf', onePage: true },
];

const chrome =
  process.env.CHROME ||
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].find((p) => fs.existsSync(p));
if (!chrome) {
  console.error('Chrome not found. Set CHROME to its path.');
  process.exit(1);
}

if (!process.argv.includes('--no-build')) {
  const env = { ...process.env };
  delete env.SHOW_DRAFTS;
  const build = spawnSync('npx astro build', { cwd: root, env, stdio: 'inherit', shell: true });
  if (build.status !== 0) process.exit(build.status ?? 1);
}

// dist/ served on a free port, as the live site serves it (folders open their index.html).
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
};
const server = http.createServer((req, res) => {
  let file = path.join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(dist)) return res.writeHead(403).end();
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/`;

let failed = false;
for (const { page, file, onePage } of pages) {
  const out = path.join(root, 'public', file);
  fs.rmSync(out, { force: true });
  // Chrome runs in its own process, so the server above keeps answering while it waits.
  const run = await new Promise((done) => {
    const child = spawn(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-first-run',
        '--no-pdf-header-footer',
        '--virtual-time-budget=6000',
        `--print-to-pdf=${out}`,
        base + page,
      ],
      { stdio: 'ignore' },
    );
    child.on('exit', (code) => done(code));
  });
  if (run !== 0 || !fs.existsSync(out)) {
    console.error(`could not print ${page}`);
    failed = true;
    continue;
  }
  const count = (fs.readFileSync(out, 'latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
  console.log(`wrote    public/${file}  (${count} page${count === 1 ? '' : 's'}, ${Math.round(fs.statSync(out).size / 1024)} KB)`);
  if (onePage && count !== 1) {
    console.error(`  ${page} should fit on one page: shorten it or make the print type smaller`);
    failed = true;
  }
  if (fs.existsSync(dist)) fs.copyFileSync(out, path.join(dist, file));
}
server.close();
process.exit(failed ? 1 : 0);

