/*
 * Prints the /resume page to the two downloadable CV PDFs, so the PDFs
 * always match the page. Writes them to dist/cv and public/cv (public/cv
 * is committed, so the files exist even on a computer without Chromium).
 *
 * Runs after the snapshot step: npm run build. Needs Playwright's Chromium:
 * npx playwright install chromium. Without it, the committed PDFs are used.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { preview } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const VERSIONS = {
  freelance: 'angelica-valenzuela-cv-freelance.pdf',
  career: 'angelica-valenzuela-cv-career.pdf',
};

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.warn('cv-pdf: Playwright is not installed; keeping the committed PDFs.');
  process.exit(0);
}

let browser;
try {
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
} catch (error) {
  console.warn(`cv-pdf: Chromium didn't start; keeping the committed PDFs. Run: npx playwright install chromium\n${error.message.split('\n')[0]}`);
  process.exit(0);
}

const server = await preview({ preview: { port: 4175, strictPort: false, open: false }, logLevel: 'silent' });
const origin = server.resolvedUrls.local[0].replace(/\/$/, '');
const context = await browser.newContext();
await context.addInitScript(() => {
  try {
    window.localStorage.setItem('avz-cookie-consent', 'denied');
  } catch {
    /* ignore */
  }
});
await context.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, (route) => route.abort());
const page = await context.newPage();

for (const dir of ['dist/cv', 'public/cv']) fs.mkdirSync(path.join(root, dir), { recursive: true });

for (const [version, file] of Object.entries(VERSIONS)) {
  await page.goto(`${origin}/resume${version === 'freelance' ? '' : `?v=${version}`}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.k-cvdoc');
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: 'print' });
  const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
  for (const dir of ['dist/cv', 'public/cv']) fs.writeFileSync(path.join(root, dir, file), pdf);
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`cv-pdf: ${file} (${Math.round(pdf.length / 1024)} kB, ${pages} page${pages === 1 ? '' : 's'})`);
  if (pages > 1) console.warn(`cv-pdf: ${file} runs over one page`);
  await page.emulateMedia({ media: 'screen' });
}

await browser.close();
await new Promise((resolve) => server.httpServer.close(resolve));
