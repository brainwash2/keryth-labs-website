import { chromium } from '@playwright/test';
import { readdir, readFile, mkdir } from 'node:fs/promises';
import { basename, extname, join, resolve } from 'node:path';

const inputDir = resolve('test-results');
const outputDir = resolve('visual-evidence');
const previewUrl = (() => {
  const rawUrl = process.env.PLAYWRIGHT_BASE_URL;
  if (!rawUrl) return 'not supplied';

  try {
    const url = new URL(rawUrl);
    url.searchParams.delete('_vercel_share');
    return `${url.origin}${url.pathname}`;
  } catch {
    return 'not supplied';
  }
})();
const commitSha = process.env.GITHUB_SHA || 'local run';

async function findJpegs(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const found = [];

  for (const entry of entries) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      found.push(...await findJpegs(fullPath));
    } else if (['.jpg', '.jpeg'].includes(extname(entry.name).toLowerCase())) {
      found.push(fullPath);
    }
  }

  return found;
}

function uniqueByFilename(files) {
  const selected = new Map();

  for (const file of files) {
    const name = basename(file);
    const previous = selected.get(name);
    const preferThis = file.includes('chromium-mobile');
    const previousIsMobile = previous?.includes('chromium-mobile') ?? false;

    if (!previous || (preferThis && !previousIsMobile)) {
      selected.set(name, file);
    }
  }

  return [...selected.values()].sort((a, b) => basename(a).localeCompare(basename(b)));
}

function prettyLabel(file) {
  return basename(file, '.jpg')
    .replaceAll('-', ' ')
    .replaceAll('_', ' ')
    .replace(/\b(en|fr|ar)\b/g, (locale) => locale.toUpperCase());
}

async function buildPdf(files, { title, outputPath, landscape }) {
  if (files.length === 0) {
    throw new Error(`No screenshots found for ${title}.`);
  }

  const pages = [];
  for (const file of files) {
    const image = (await readFile(file)).toString('base64');
    const label = prettyLabel(file);
    const isMockedContact = /contact-(email-unconfigured|submission-success)/.test(file);
    pages.push(`
      <section class="sheet">
        <header>
          <h2>${label}</h2>
          <p>${isMockedContact ? 'MOCKED TEST STATE - no email was sent' : 'Static screenshot from the live preview'}</p>
        </header>
        <img src="data:image/jpeg;base64,${image}" alt="${label}">
        <footer>Preview: ${previewUrl} · Commit: ${commitSha}</footer>
      </section>
    `);
  }

  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          @page { size: A4 ${landscape ? 'landscape' : 'portrait'}; margin: 10mm; }
          * { box-sizing: border-box; }
          body { margin: 0; color: #17191d; font-family: Arial, sans-serif; }
          .cover, .sheet {
            width: 100%;
            height: 185mm;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            page-break-after: always;
            break-after: page;
          }
          .cover { align-items: flex-start; padding: 18mm; }
          .cover h1 { font-size: 30pt; margin: 0 0 12mm; }
          .cover p { font-size: 11pt; line-height: 1.7; margin: 2mm 0; }
          .sheet { justify-content: flex-start; }
          .sheet header { width: 100%; margin-bottom: 5mm; }
          .sheet h2 { font-size: 15pt; margin: 0 0 2mm; text-transform: capitalize; }
          .sheet header p { margin: 0; font-size: 8pt; color: #60656b; }
          .sheet img { max-width: 100%; max-height: 158mm; object-fit: contain; }
          .sheet footer { margin-top: 4mm; width: 100%; font-size: 7pt; color: #777; }
          .sheet:last-child { page-break-after: auto; break-after: auto; }
        </style>
      </head>
      <body>
        <section class="cover">
          <h1>KERYTH LABS<br>Visual Evidence</h1>
          <p><strong>${title}</strong></p>
          <p>Source: Playwright screenshots captured from the supplied Vercel preview.</p>
          <p>Preview URL: ${previewUrl}</p>
          <p>Commit under review: ${commitSha}</p>
          <p>Screenshot count: ${files.length}</p>
          <p>Locales: English, French and Arabic (RTL).</p>
          <p>Contact states, where present, are mocked. No real email was sent.</p>
          <p>These are static captures and do not prove interaction behavior.</p>
        </section>
        ${pages.join('\n')}
      </body>
    </html>
  `;

  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(async () => {
      await Promise.all(Array.from(document.images).map((image) => image.decode().catch(() => undefined)));
    });
    await page.pdf({
      path: outputPath,
      format: 'A4',
      landscape,
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
      margin: { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' },
    });
  } finally {
    await browser.close();
  }

  const { size } = await import('node:fs/promises').then((fs) => fs.stat(outputPath));
  return { file: outputPath, screenshots: files.length, sizeBytes: size };
}

await mkdir(outputDir, { recursive: true });
const images = await findJpegs(inputDir);

const desktopFiles = uniqueByFilename(
  images.filter((file) => /(desktop-|laptop-|tablet-)/.test(basename(file)))
);
const mobileFiles = uniqueByFilename(
  images.filter((file) => /(mobile-360|contact-email-unconfigured|contact-submission-success)/.test(basename(file)))
);

if (desktopFiles.length === 0 || mobileFiles.length === 0) {
  throw new Error(`Expected desktop/tablet and mobile screenshots; found desktop=${desktopFiles.length}, mobile=${mobileFiles.length}, total JPEG=${images.length}.`);
}

const desktop = await buildPdf(desktopFiles, {
  title: 'Desktop & Tablet - English, French and Arabic',
  outputPath: join(outputDir, 'keryth-labs-pr16-desktop-tablet.pdf'),
  landscape: true,
});
const mobile = await buildPdf(mobileFiles, {
  title: 'Mobile - English, French and Arabic',
  outputPath: join(outputDir, 'keryth-labs-pr16-mobile.pdf'),
  landscape: false,
});

console.log(JSON.stringify({
  previewUrl,
  commitSha,
  totalJpegScreenshots: images.length,
  desktop,
  mobile,
}, null, 2));
