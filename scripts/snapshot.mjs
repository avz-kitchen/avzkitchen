/*
 * Saves each prerendered page's finished HTML into dist, so crawlers that
 * don't run JavaScript (Bing, LinkedIn, AI crawlers) see the content, and
 * visitors see text before the script has loaded.
 *
 * Runs after prerender.mjs. It serves dist with `vite preview`, opens every
 * dist/**\/index.html in headless Chromium and copies the rendered #root
 * into that file. The cookie choice is preset to "denied", so the banner
 * isn't baked in and no analytics script loads.
 *
 * Needs Playwright's Chromium once per computer: npx playwright install chromium
 * If it's missing, the build still finishes, with a warning.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { preview } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const EMPTY_ROOT = '<div id="root"></div>';
const SKIP = new Set(['/styleguide']);

function findPages(dir, base = '') {
  const pages = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name === 'assets') continue;
      pages.push(...findPages(path.join(dir, entry.name), `${base}/${entry.name}`));
    } else if (entry.name === 'index.html') {
      pages.push({ route: base || '/', file: path.join(dir, entry.name) });
    }
  }
  return pages;
}

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.warn('snapshot: Playwright is not installed, so pages keep an empty body. Run npm install.');
  process.exit(0);
}

let browser;
try {
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
} catch (error) {
  console.warn(`snapshot: Chromium didn't start, so pages keep an empty body. Run: npx playwright install chromium\n${error.message.split('\n')[0]}`);
  process.exit(0);
}

const server = await preview({ preview: { port: 4174, strictPort: false, open: false }, logLevel: 'silent' });
const origin = server.resolvedUrls.local[0].replace(/\/$/, '');
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
await context.addInitScript(() => {
  try {
    window.localStorage.setItem('avz-cookie-consent', 'denied');
  } catch {
    /* storage blocked: the banner would show, which is still valid HTML */
  }
});
/* nothing outside the site is needed for the snapshot */
await context.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, (route) => route.abort());
const page = await context.newPage();

const pages = findPages(distDir).filter(({ route }) => !SKIP.has(route));
let done = 0;
let failed = 0;
for (const { route, file } of pages) {
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes(EMPTY_ROOT)) continue; // already has content
  try {
    await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
    await page.waitForSelector('#main-content h1', { timeout: 10000 });
    const root = await page.$eval('#root', (el) => el.innerHTML);
    fs.writeFileSync(file, html.replace(EMPTY_ROOT, `<div id="root">${root}</div>`), 'utf8');
    done += 1;
  } catch (error) {
    failed += 1;
    console.warn(`snapshot: skipped ${route} (${error.message.split('\n')[0]})`);
  }
}

await browser.close();
await new Promise((resolve) => server.httpServer.close(resolve));
console.log(`Snapshot complete: ${done} pages${failed ? `, ${failed} skipped` : ''}`);
