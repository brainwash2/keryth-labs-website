import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const viewport = { width: 1280, height: 800 };
const outputDir = resolve('tmp/keryth-project-captures');

const projects = [
  { slug: 'radia-store', url: 'https://radia-store.vercel.app/' },
  { slug: 'abc-store', url: 'https://abc-store-seven.vercel.app/' },
  { slug: 'dzwire-news', url: 'https://dzwire-news.vercel.app/' },
  { slug: 'cryptobrainnews', url: 'https://cryptobrainnews.vercel.app/' },
];

const suspiciousStatePattern =
  /\\b(?:loading|syncing|synchronizing|please wait|chargement|actualisation|initializing|initialising)\\b/gi;

await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const project of projects) {
    const context = await browser.newContext({
      viewport,
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const consoleErrors = [];
    const pageErrors = [];

    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('pageerror', (error) => pageErrors.push(error.message));

    try {
      const response = await page.goto(project.url, {
        waitUntil: 'domcontentloaded',
        timeout: 60_000,
      });

      if (!response) throw new Error('Navigation returned no HTTP response.');

      await page.locator('body').waitFor({ state: 'visible', timeout: 15_000 });
      // Allow client-rendered content and data requests to settle. Some projects
      // keep sockets or polling requests open, so network-idle is best-effort.
      await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined);
      await page.waitForTimeout(1_000);
      await page.evaluate(async () => {
        if (document.fonts) await document.fonts.ready;
        const visibleImages = Array.from(document.images).filter((image) => {
          const rect = image.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight;
        });
        await Promise.all(visibleImages.map((image) => image.decode().catch(() => undefined)));
      });

      const pageInfo = await page.evaluate(() => {
        const visibleImages = Array.from(document.images).filter((image) => {
          const rect = image.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight;
        });
        return {
          title: document.title,
          h1: Array.from(document.querySelectorAll('h1'))
            .filter((element) => element.getBoundingClientRect().width > 0)
            .map((element) => element.textContent?.trim() ?? ''),
          visibleImageCount: visibleImages.length,
          brokenVisibleImages: visibleImages
            .filter((image) => !image.complete || image.naturalWidth === 0)
            .map((image) => image.currentSrc || image.src),
          bodyText: document.body.innerText,
        };
      });

      const suspiciousStateMatches = [...pageInfo.bodyText.matchAll(suspiciousStatePattern)]
        .slice(0, 12)
        .map((match) => match[0]);

      const file = join(outputDir, `${project.slug}-1280x800.png`);
      await page.screenshot({
        path: file,
        type: 'png',
        fullPage: false,
        animations: 'disabled',
        caret: 'hide',
        timeout: 30_000,
      });

      results.push({
        slug: project.slug,
        url: project.url,
        finalUrl: page.url(),
        httpStatus: response.status(),
        title: pageInfo.title,
        h1: pageInfo.h1,
        viewport,
        screenshot: file,
        visibleImageCount: pageInfo.visibleImageCount,
        brokenVisibleImages: pageInfo.brokenVisibleImages,
        suspiciousStateMatches,
        consoleErrors: consoleErrors.slice(0, 10),
        pageErrors: pageErrors.slice(0, 10),
        reviewRequired:
          response.status() >= 400 ||
          pageInfo.h1.length === 0 ||
          pageInfo.brokenVisibleImages.length > 0 ||
          suspiciousStateMatches.length > 0 ||
          pageErrors.length > 0,
      });
    } catch (error) {
      results.push({
        slug: project.slug,
        url: project.url,
        error: error instanceof Error ? error.message : String(error),
        reviewRequired: true,
      });
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

const manifestPath = join(outputDir, 'manifest.json');
await writeFile(manifestPath, JSON.stringify({ viewport, results }, null, 2) + '\\n', 'utf8');

console.log(JSON.stringify({
  outputDir,
  manifestPath,
  results,
}, null, 2));

if (results.some((result) => result.reviewRequired)) {
  console.error('One or more captures require manual review. Existing portfolio assets were not changed.');
  process.exitCode = 1;
}
