import { expect, test, type Page, type TestInfo } from '@playwright/test';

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

async function captureViewport(
  page: Page,
  testInfo: TestInfo,
  filename: string
) {
  await page.screenshot({
    path: testInfo.outputPath(filename),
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
    'Run manually with CAPTURE_VISUAL_EVIDENCE=true to collect the visual evidence pack.'
  );
  test.setTimeout(120_000);
  const viewport = isMobile ? { width: 360, height: 800, label: 'mobile-360' } : { width: 1280, height: 900, label: 'desktop-1280' };
  await page.setViewportSize(viewport);

  for (const locale of ['en', 'fr'] as const) {
    for (const slug of ['radia-store', 'abc-store', 'dzwire-news', 'cryptobrainnews'] as const) {
      await page.goto(`/${locale}/work/${slug}`, { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.getByTestId('case-study-media-image')).toBeVisible();
      await prepareVisualCapture(page);
      await captureViewport(page, testInfo, `case-study-${locale}-${viewport.label}-${slug}.png`);
    }
  }
});

test('captures the homepage across key responsive breakpoints and both locales', async ({ page, isMobile }, testInfo) => {
  test.skip(
    process.env.CAPTURE_VISUAL_EVIDENCE !== 'true',
    'Run manually with CAPTURE_VISUAL_EVIDENCE=true to collect the visual evidence pack.'
  );
  test.setTimeout(120_000);
  const widths = isMobile
    ? [{ width: 360, height: 800, label: 'mobile-360' }]
    : [
        { width: 1440, height: 900, label: 'desktop-1440' },
        { width: 1024, height: 900, label: 'laptop-1024' },
        { width: 768, height: 900, label: 'tablet-768' },
      ];

  for (const viewport of widths) {
    await page.setViewportSize(viewport);
    for (const locale of ['en', 'fr'] as const) {
      await page.goto(`/${locale}`, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('#top h1')).toBeVisible();
      await prepareVisualCapture(page);
      await captureViewport(page, testInfo, `homepage-${locale}-${viewport.label}.png`);

      // Capture the two most important long-page conversion and process sections
      // at primary desktop and narrow mobile widths, not every section at every size.
      if (viewport.width === 1440 || viewport.width === 360) {
        const device = viewport.label;
        await captureSection(page, testInfo, '#process', `process-${locale}-${device}.png`);
        await captureSection(page, testInfo, '#contact', `contact-${locale}-${device}.png`);
      }
    }
  }
});

test('captures honest contact fallback and success states without calling Resend', async ({ page }, testInfo) => {
  test.skip(
    process.env.CAPTURE_VISUAL_EVIDENCE !== 'true',
    'Run manually with CAPTURE_VISUAL_EVIDENCE=true to collect the visual evidence pack.'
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
  await captureViewport(page, testInfo, 'contact-email-unconfigured.png');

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
  await captureViewport(page, testInfo, 'contact-submission-success.png');
});
