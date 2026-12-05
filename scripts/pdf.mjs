// PDF export: prints every story of the single-file export to an A4 PDF - for
// bid portals, mail attachments and print-outs. Runs `npm run export` first if
// there is no export yet. Uses the Chromium that Playwright installs
// (`npx playwright install chromium`).
//
//   node scripts/pdf.mjs [--lang en|de] [--story <id>] [--file export/<name>.html] [--out export]
//
// The page is opened with ?print, so every component shows its final state
// (see usePrinting in src/kit/motion.tsx), and printed with the print styles
// in src/print.css and the print colours in src/brand/theme.css.

import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .reduce((pairs, a, i, all) => (a.startsWith('--') ? [...pairs, [a.slice(2), all[i + 1]]] : pairs), [])
);
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const file = resolve(args.file ?? join('export', `${pkg.name}.html`));
const outDir = resolve(args.out ?? 'export');
const lang = args.lang ?? 'en';

if (!existsSync(file)) execSync('npm run export', { stdio: 'inherit' });
mkdirSync(outDir, { recursive: true });

const url = pathToFileURL(file).href;
const browser = await chromium.launch();
const page = await browser.newPage();

// the home page lists every story; a repository with one story opens it directly
await page.goto(`${url}?lang=${lang}`);
const listed = await page.$$eval('a.story-card', (links) => links.map((link) => link.getAttribute('href').slice(1)));
const ids = args.story ? [args.story] : listed.length ? listed : [''];

for (const id of ids) {
  await page.goto(`${url}?print&lang=${lang}${id ? `#${id}` : ''}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const title = await page.title();
  const name = `${id || pkg.name}${lang === 'en' ? '' : `-${lang}`}.pdf`;
  const out = join(outDir, name);
  await page.pdf({
    path: out,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: `<div style="width:100%;padding:0 14mm;font:8px system-ui,sans-serif;color:#5b6079;display:flex;justify-content:space-between"><span>${title.replace(/</g, '&lt;')}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`
  });
  const kb = Math.round(statSync(out).size / 1024);
  console.log(`pdf ${relative(process.cwd(), out)} (${kb} KB)`);
}

await browser.close();
