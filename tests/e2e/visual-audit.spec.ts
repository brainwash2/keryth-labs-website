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
  // Full-page screenshots do not scroll naturally, so whileInView elements
  // can remain at their initial opacity. Scroll each initially-hidden main
  // content element into view and wait for its entrance animation to finish.
  const animatedTargets = await page
    .locator('main [style*="opacity: 0"], main [style*="opacity:0"]')
    .all();

  for (const target of animatedTargets) {
    // A tall card may be partially visible enough for Playwright's
    // scrollIntoViewIfNeeded() to do nothing, while still below Framer Motion's
    // whileInView threshold. Center it deliberately to trigger the observer.
    await target.evaluate((element) => {
      element.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
    });
    await expect(target).toHaveCSS('opacity', '1', { timeout: 8_000 });
  }

  // Return instantly to the top so the full-page capture starts at the Hero.
  await page.evaluate(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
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
