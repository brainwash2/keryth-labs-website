import { expect, test, type Page, type TestInfo } from '@playwright/test';

const locales = ['en', 'fr', 'ar'] as const;
const caseStudies = ['radia-store', 'abc-store', 'dzwire-news', 'cryptobrainnews'] as const;


test.beforeEach(async ({ page }) => {
  if (process.env.CAPTURE_VISUAL_EVIDENCE !== 'true') return;

  const previewUrl = process.env.PLAYWRIGHT_BASE_URL;
  if (!previewUrl) {
    throw new Error('PLAYWRIGHT_BASE_URL must point to the Vercel preview.');
  }

  const preview = new URL(previewUrl);
  // Vercel's temporary share URL sets an authentication cookie on first visit.
  // Later page.goto('/en'), page.goto('/fr') and case-study navigations reuse it.
  if (preview.searchParams.has('_vercel_share')) {
    const response = await page.goto(preview.toString(), { waitUntil: 'domcontentloaded' });
    if (!response || response.status() >= 400) {
      throw new Error(`Could not authenticate to the shared Vercel preview (HTTP ${response?.status() ?? 'no response'}).`);
    }
  }
});

async function prepareVisualCapture(page: Page) {
  // Disable entrance transforms only in the QA page so screenshots are stable.
  await page.addStyleTag({
    content: `
      main [style*="opacity"] {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
      }
    `,
  });
}

async function waitForVisibleAssets(page: Page) {
  await page.evaluate(async () => {
    if (document.fonts) await document.fonts.ready;

    const visibleImages = Array.from(document.images).filter((image) => {
      const rect = image.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
    });

    await Promise.all(visibleImages.map((image) => image.decode().catch(() => undefined)));
  });
}

async function captureViewport(
  page: Page,
  testInfo: TestInfo,
  filename: string
) {
  await waitForVisibleAssets(page);
  await page.screenshot({
    path: testInfo.outputPath(filename),
    type: 'jpeg',
    quality: 65,
    fullPage: false,
    animations: 'disabled',
    caret: 'hide',
    timeout: 20_000,
  });
}

async function captureSection(
  page: Page,
  testInfo: TestInfo,
  selector: string,
  filename: string
) {
  const section = page.locator(selector);
  await expect(section).toBeVisible();
  await section.scrollIntoViewIfNeeded();
  await captureViewport(page, testInfo, filename);
}

test('captures localized case-study first views on desktop and mobile', async ({ page, isMobile }, testInfo) => {
  test.skip(
    process.env.CAPTURE_VISUAL_EVIDENCE !== 'true',
    'Run with CAPTURE_VISUAL_EVIDENCE=true to collect the visual evidence pack.'
  );
  test.setTimeout(180_000);

  const viewport = isMobile
    ? { width: 360, height: 800, label: 'mobile-360' }
    : { width: 1280, height: 900, label: 'desktop-1280' };

  await page.setViewportSize(viewport);

  for (const locale of locales) {
    for (const slug of caseStudies) {
      await page.goto(`/${locale}/work/${slug}`, { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.getByTestId('case-study-media-image')).toBeVisible();
      await prepareVisualCapture(page);
      await captureViewport(
        page,
        testInfo,
        `case-study-${locale}-${viewport.label}-${slug}.jpg`
      );
    }
  }
});

test('captures the homepage and every primary section in EN, FR and AR', async ({ page, isMobile }, testInfo) => {
  test.skip(
    process.env.CAPTURE_VISUAL_EVIDENCE !== 'true',
    'Run with CAPTURE_VISUAL_EVIDENCE=true to collect the visual evidence pack.'
  );
  test.setTimeout(180_000);

  const viewports = isMobile
    ? [{ width: 360, height: 800, label: 'mobile-360' }]
    : [
        { width: 1440, height: 900, label: 'desktop-1440' },
        { width: 1280, height: 900, label: 'desktop-1280' },
        { width: 1024, height: 900, label: 'laptop-1024' },
        { width: 768, height: 900, label: 'tablet-768' },
      ];

  const sections = [
    ['#work', 'work'],
    ['#about', 'about'],
    ['#services', 'services'],
    ['#engagement', 'engagement-pricing'],
    ['#process', 'process'],
    ['#faq', 'faq'],
    ['#contact', 'contact'],
  ] as const;

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);

    for (const locale of locales) {
      await page.goto(`/${locale}`, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('#top h1')).toBeVisible();
      await prepareVisualCapture(page);
      await captureViewport(
        page,
        testInfo,
        `homepage-${locale}-${viewport.label}.jpg`
      );

      if (viewport.width === 1440 || viewport.width === 360) {
        for (const [selector, label] of sections) {
          await captureSection(
            page,
            testInfo,
            selector,
            `${label}-${locale}-${viewport.label}.jpg`
          );
        }
      }
    }
  }
});

test('captures mocked contact fallback and success states without calling Resend', async ({ page }, testInfo) => {
  test.skip(
    process.env.CAPTURE_VISUAL_EVIDENCE !== 'true',
    'Run with CAPTURE_VISUAL_EVIDENCE=true to collect the visual evidence pack.'
  );
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en', { waitUntil: 'domcontentloaded' });

  await page.route('**/api/contact', async (route) => {
    await route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: false,
        code: 'email_not_configured',
        error: 'Email delivery is not configured.',
      }),
    });
  });

  const fillEnquiry = async () => {
    await page.locator('#enquiry-name').fill('Visual QA Client');
    await page.locator('#enquiry-email').fill('visual-qa@example.test');
    await page.locator('#enquiry-company').fill('Example Test Studio');
    await page.locator('#enquiry-message').fill(
      'We need a responsive business website with a clear service catalogue.'
    );
    await page.locator('#enquiry-consent').check();
    await page.locator('#contact form').getByRole('button', { name: 'Prepare project brief' }).click();
  };

  await fillEnquiry();
  let panel = page.locator('#contact [aria-live="polite"]');
  await expect(panel.getByRole('heading', { name: 'Your project brief is ready' })).toBeVisible();
  await panel.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(panel.getByRole('alert')).toContainText('Online email delivery is not configured yet');
  await panel.scrollIntoViewIfNeeded();
  await captureViewport(page, testInfo, 'contact-email-unconfigured.jpg');

  await panel.getByRole('button', { name: 'Edit enquiry' }).click();
  await page.locator('#contact form').getByRole('button', { name: 'Prepare project brief' }).click();
  panel = page.locator('#contact [aria-live="polite"]');

  await page.unroute('**/api/contact');
  await page.route('**/api/contact', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });

  await panel.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(panel.getByRole('status')).toContainText('submitted successfully');
  await panel.scrollIntoViewIfNeeded();
  await captureViewport(page, testInfo, 'contact-submission-success.jpg');
});
