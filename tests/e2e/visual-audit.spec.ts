import { expect, test, type Page, type TestInfo } from '@playwright/test';

const sectionTargets = [
  { name: 'hero', selector: '#top' },
  { name: 'work', selector: '#work' },
  { name: 'about', selector: '#about' },
  { name: 'services', selector: '#services' },
  { name: 'pricing', selector: '#engagement' },
  { name: 'process', selector: '#process' },
  { name: 'faq', selector: '#faq' },
  { name: 'contact', selector: '#contact' },
  { name: 'footer', selector: 'footer' },
] as const;

async function revealInViewAnimations(page: Page) {
  // Prepare only the screenshot DOM. Functional reveal behavior is tested
  // separately by the Process visibility test.
  // Match the style attribute, not a specific opacity value: Framer Motion
  // updates that value while animating, which made target-count snapshots race.
  // A persistent test-page CSS rule wins over those inline updates without
  // changing the actual components or production behavior.
  await page.addStyleTag({
    content: `
      main [style*="opacity"] {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
      }
    `,
  });

  const animatedTargets = page.locator('main [style*="opacity"]');
  for (const target of await animatedTargets.all()) {
    await expect(target).toHaveCSS('opacity', '1');
  }

  // Return instantly to the top so the full-page capture starts at the Hero.
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
}
async function captureSection(
  page: Page,
  testInfo: TestInfo,
  locale: 'en' | 'fr',
  device: string,
  sectionName: string,
  selector: string
) {
  const section = page.locator(selector);
  await expect(section).toBeVisible();
  await section.scrollIntoViewIfNeeded();

  // Capture the viewport after scrolling rather than the entire element.
  // This avoids unstable-element waits from sticky navigation and animated
  // sections while preserving the actual in-page viewing context.
  await page.screenshot({
    path: testInfo.outputPath(`${locale}-${device}-${sectionName}.png`),
    fullPage: false,
    animations: 'disabled',
    caret: 'hide',
    timeout: 60_000,
  });
}

test('captures localized project case-study page evidence', async ({ page, isMobile }, testInfo) => {
  test.setTimeout(120_000);
  const viewport = isMobile
    ? { width: 360, height: 800, label: 'mobile-360' }
    : { width: 1280, height: 900, label: 'desktop-1280' };
  await page.setViewportSize({ width: viewport.width, height: viewport.height });

  const projects = [
    'radia-store',
    'abc-store',
    'dzwire-news',
    'cryptobrainnews',
  ] as const;

  for (const locale of ['en', 'fr'] as const) {
    for (const slug of projects) {
      await page.goto(`/${locale}/work/${slug}`);
      await page.evaluate(async () => {
        if (document.fonts?.ready) await document.fonts.ready;
      });
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.locator('main img')).toBeVisible();
      await page.screenshot({
        path: testInfo.outputPath(`case-study-${locale}-${viewport.label}-${slug}.png`),
        fullPage: true,
        animations: 'disabled',
        caret: 'hide',
        timeout: 60_000,
      });
    }
  }
});

test('captures visual audit evidence across locales and viewport sizes', async ({ page, isMobile }, testInfo) => {
  // This is an evidence-collection test, so allow enough time for full-page
  // screenshots of the long, WebGL-enhanced page in CI.
  test.setTimeout(180_000);

  const device = isMobile ? 'mobile-360' : 'desktop';
  const widths = isMobile
    ? [{ width: 360, height: 800, label: 'mobile-360' }]
    : [
        { width: 1280, height: 900, label: 'desktop-1280' },
        { width: 1024, height: 900, label: 'desktop-1024' },
        { width: 768, height: 900, label: 'tablet-768' },
      ];

  for (const viewport of widths) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });

    for (const locale of ['en', 'fr'] as const) {
      await page.goto(`/${locale}`);
      await page.evaluate(async () => {
        if (document.fonts?.ready) await document.fonts.ready;
      });
      await revealInViewAnimations(page);

      if (isMobile || viewport.width === 1280) {
        await page.screenshot({
          path: testInfo.outputPath(`${locale}-${viewport.label}-full-page.png`),
          fullPage: true,
          animations: 'disabled',
          caret: 'hide',
          timeout: 60_000,
        });
      } else {
        await page.screenshot({
          path: testInfo.outputPath(`${locale}-${viewport.label}-viewport.png`),
          fullPage: false,
          animations: 'disabled',
          caret: 'hide',
          timeout: 60_000,
        });
      }

      // Detailed section viewport captures at the primary desktop and narrow
      // mobile widths. These are less expensive and more representative than
      // cropping tall elements that contain sticky/fixed UI.
      if (
        (isMobile && viewport.width === 360) ||
        (!isMobile && viewport.width === 1280)
      ) {
        for (const target of sectionTargets) {
          await captureSection(
            page,
            testInfo,
            locale,
            device,
            target.name,
            target.selector
          );
        }
      }
    }
  }

  // Exercise both visible UI outcomes with a mocked API. This never calls Resend.
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/en');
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
  await page.screenshot({
    path: testInfo.outputPath('en-mobile-360-contact-unconfigured-fallback.png'),
    fullPage: false,
    animations: 'disabled',
    caret: 'hide',
    timeout: 60_000,
  });

  await panel.getByRole('button', { name: 'Edit enquiry' }).click();
  await page.locator('#contact form').getByRole('button', { name: 'Prepare project brief' }).click();
  panel = page.locator('#contact [aria-live="polite"]');

  // Replace the route with a successful mocked response for a separate UI state.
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
  await page.screenshot({
    path: testInfo.outputPath('en-mobile-360-contact-success-mocked.png'),
    fullPage: false,
    animations: 'disabled',
    caret: 'hide',
    timeout: 60_000,
  });
});


test('captures standalone studio pages in both locales at desktop and mobile widths', async ({ page, isMobile }, testInfo) => {
  test.setTimeout(120_000);
  const viewport = isMobile
    ? { width: 360, height: 800, label: 'mobile-360' }
    : { width: 1280, height: 900, label: 'desktop-1280' };
  await page.setViewportSize({ width: viewport.width, height: viewport.height });

  for (const locale of ['en', 'fr'] as const) {
    for (const route of ['work', 'services', 'pricing', 'about', 'contact'] as const) {
      await page.goto(`/${locale}/${route}`);
      await page.evaluate(async () => {
        if (document.fonts?.ready) await document.fonts.ready;
      });
      await expect(page.locator('main h1')).toBeVisible();
      await page.screenshot({
        path: testInfo.outputPath(`standalone-${locale}-${viewport.label}-${route}.png`),
        fullPage: false,
        animations: 'disabled',
        caret: 'hide',
        timeout: 60_000,
      });
    }
  }
});
