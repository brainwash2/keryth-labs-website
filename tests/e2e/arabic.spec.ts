import { expect, test } from '@playwright/test';

const arabicRoutes = [
  '/ar',
  '/ar/work',
  '/ar/services',
  '/ar/pricing',
  '/ar/about',
  '/ar/contact',
  '/ar/legal',
  '/ar/privacy',
  '/ar/work/radia-store',
  '/ar/work/abc-store',
  '/ar/work/dzwire-news',
  '/ar/work/cryptobrainnews',
] as const;

test('Arabic homepage declares RTL and renders the full localized studio content', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/ar', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('main')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('main')).toHaveAttribute('dir', 'rtl');

  await expect(page.locator('#work')).toContainText('أعمالنا');
  await expect(page.locator('#about')).toContainText('من نحن');
  await expect(page.locator('#services')).toContainText('الخدمات');
  await expect(page.locator('#engagement')).toContainText('الأسعار');
  await expect(page.locator('#process')).toContainText('منهجية العمل');
  await expect(page.locator('#contact')).toContainText('التواصل');

  if (isMobile) {
    const menuButton = page.getByRole('button', { name: 'القائمة' });
    await expect(menuButton).toBeInViewport();
    await menuButton.click();
    const languageNav = page.locator('#mobile-menu-drawer').getByRole('navigation', { name: 'اللغة' });
    await expect(languageNav.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/en');
    await expect(languageNav.getByRole('link', { name: 'Français' })).toHaveAttribute('href', '/fr');
    await expect(languageNav.getByRole('link', { name: 'العربية' })).toHaveAttribute('aria-current', 'page');
  } else {
    const languageNav = page.locator('#nav').getByRole('navigation', { name: 'اللغة' });
    await expect(languageNav.getByRole('link', { name: 'EN' })).toHaveAttribute('href', '/en');
    await expect(languageNav.getByRole('link', { name: 'FR' })).toHaveAttribute('href', '/fr');
    await expect(languageNav.getByRole('link', { name: 'AR' })).toHaveAttribute('aria-current', 'page');
  }
});

test('all Arabic standalone and case-study routes render with RTL document metadata', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const route of arabicRoutes) {
    const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
    expect(response?.status(), `Expected ${route} to return HTTP 200`).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('h1').first()).toBeVisible();
  }
});

test('Arabic pages publish canonical URLs and EN/FR/AR language alternates', async ({ page }) => {
  await page.goto('/ar/work/abc-store', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://keryth-labs-website.vercel.app/ar/work/abc-store'
  );
  for (const locale of ['en', 'fr', 'ar'] as const) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${locale}"]`)).toHaveAttribute(
      'href',
      `https://keryth-labs-website.vercel.app/${locale}/work/abc-store`
    );
  }

  const sitemap = await page.request.get(new URL('/sitemap.xml', page.url()).toString());
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toContain('https://keryth-labs-website.vercel.app/ar');
  expect(xml).toContain('https://keryth-labs-website.vercel.app/ar/work/cryptobrainnews');
});

test('Arabic layout has no horizontal overflow at mobile, tablet and desktop widths', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/ar', { waitUntil: 'domcontentloaded' });

    const marquee = page.locator('.marquee-band');
    await expect(marquee).toHaveAttribute('dir', 'ltr');
    await expect(marquee.locator('.mq-item b').first()).toHaveAttribute('dir', 'auto');

    const ecommerceOfferPrice = page.getByTestId('ecommerce-offer-price');
    if (width < 640) {
      const priceDimensions = await ecommerceOfferPrice.evaluate((element) => ({
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
        whiteSpace: getComputedStyle(element).whiteSpace,
      }));
      expect(
        priceDimensions.scrollWidth,
        `Arabic e-commerce offer price overflows its own box at ${width}px: ${JSON.stringify(priceDimensions)}`
      ).toBeLessThanOrEqual(priceDimensions.clientWidth + 1);
    }

    const dimensions = await page.evaluate(() => {
      const viewport = document.documentElement.clientWidth;
      const scrollX = window.scrollX;
      const isOutsideDocument = (left: number, right: number) => left < -1 || right > viewport + 1;

      const diagnostics = Array.from(document.querySelectorAll<HTMLElement>('body *'))
        .map((element) => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          const fixed = style.position === 'fixed';
          // getBoundingClientRect() is viewport-relative. In RTL Chromium may start
          // the document at a negative scrollX, so convert back to document space
          // before deciding whether an element truly exceeds the layout viewport.
          const documentLeft = rect.left + (fixed ? 0 : scrollX);
          const documentRight = rect.right + (fixed ? 0 : scrollX);
          let insideFixedLayer = fixed;
          let insideClippedLayer = ['hidden', 'clip', 'scroll', 'auto'].includes(style.overflowX);
          let hiddenByAncestor = style.display === 'none' || style.visibility === 'hidden';
          const clippingAncestors: string[] = [];

          let ancestor = element.parentElement;
          while (ancestor && ancestor !== document.body && ancestor !== document.documentElement) {
            const ancestorStyle = getComputedStyle(ancestor);
            const name = ancestor.id
              ? `#${ancestor.id}`
              : ancestor.className && typeof ancestor.className === 'string'
                ? `.${ancestor.className.trim().split(/\\s+/).slice(0, 2).join('.')}`
                : ancestor.tagName.toLowerCase();

            if (ancestorStyle.position === 'fixed') insideFixedLayer = true;
            if (ancestorStyle.display === 'none' || ancestorStyle.visibility === 'hidden') hiddenByAncestor = true;
            if (['hidden', 'clip', 'scroll', 'auto'].includes(ancestorStyle.overflowX)) {
              insideClippedLayer = true;
              clippingAncestors.push(name);
            }
            if (ancestorStyle.clipPath !== 'none') {
              insideClippedLayer = true;
              clippingAncestors.push(`${name} (clip-path)`);
            }
            ancestor = ancestor.parentElement;
          }

          return {
            tag: element.tagName.toLowerCase(),
            id: element.id || undefined,
            className: typeof element.className === 'string' ? element.className : undefined,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            documentLeft: Math.round(documentLeft),
            documentRight: Math.round(documentRight),
            width: Math.round(rect.width),
            position: style.position,
            overflowX: style.overflowX,
            insideFixedLayer,
            insideClippedLayer,
            hiddenByAncestor,
            clippingAncestors: clippingAncestors.slice(0, 3),
          };
        })
        .filter((item) => isOutsideDocument(item.documentLeft, item.documentRight))
        .filter((item) => !item.insideFixedLayer && !item.insideClippedLayer && !item.hiddenByAncestor)
        .sort((a, b) => {
          const overflowA = Math.max(Math.max(0, -a.documentLeft), Math.max(0, a.documentRight - viewport));
          const overflowB = Math.max(Math.max(0, -b.documentLeft), Math.max(0, b.documentRight - viewport));
          return overflowB - overflowA;
        })
        .slice(0, 20);

      const inspectElement = (element: HTMLElement | null) => {
        if (!element) return null;
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        const before = getComputedStyle(element, '::before');
        const after = getComputedStyle(element, '::after');
        return {
          tag: element.tagName.toLowerCase(),
          id: element.id || undefined,
          className: typeof element.className === 'string' ? element.className : undefined,
          rect: {
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          },
          documentRect: {
            left: Math.round(rect.left + (style.position === 'fixed' ? 0 : scrollX)),
            right: Math.round(rect.right + (style.position === 'fixed' ? 0 : scrollX)),
          },
          scrollWidth: element.scrollWidth,
          clientWidth: element.clientWidth,
          offsetWidth: element.offsetWidth,
          position: style.position,
          direction: style.direction,
          overflowX: style.overflowX,
          width: style.width,
          minWidth: style.minWidth,
          insetInlineStart: style.insetInlineStart,
          insetInlineEnd: style.insetInlineEnd,
          transform: style.transform,
          before: {
            content: before.content,
            position: before.position,
            left: before.left,
            right: before.right,
            width: before.width,
          },
          after: {
            content: after.content,
            position: after.position,
            left: after.left,
            right: after.right,
            width: after.width,
          },
        };
      };
      const layoutDiagnostics = [
        document.documentElement,
        document.body,
        document.querySelector<HTMLElement>('#gl'),
        document.querySelector<HTMLElement>('.grain-layer'),
        document.querySelector<HTMLElement>('#nav'),
        document.querySelector<HTMLElement>('#mobile-menu-drawer'),
        document.querySelector<HTMLElement>('main'),
        ...Array.from(document.querySelectorAll<HTMLElement>('main > section')),
        document.querySelector<HTMLElement>('.hero-section'),
        document.querySelector<HTMLElement>('.marquee-band'),
        document.querySelector<HTMLElement>('.mq-track'),
        document.querySelector<HTMLElement>('footer'),
        document.querySelector<HTMLElement>('.f-word'),
      ].map((element) => inspectElement(element as HTMLElement | null));
      const bodyRect = document.body.getBoundingClientRect();
      return {
        viewport,
        innerWidth: window.innerWidth,
        visualViewportWidth: window.visualViewport?.width ?? null,
        scrollX,
        htmlScrollLeft: document.documentElement.scrollLeft,
        bodyScrollLeft: document.body.scrollLeft,
        htmlScrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        htmlClientWidth: document.documentElement.clientWidth,
        bodyClientWidth: document.body.clientWidth,
        bodyOffsetWidth: document.body.offsetWidth,
        layoutDiagnostics,
        bodyRect: {
          left: Math.round(bodyRect.left),
          right: Math.round(bodyRect.right),
          width: Math.round(bodyRect.width),
        },
        unclippedOffenders: diagnostics,
      };
    });
    expect(
      dimensions.htmlScrollWidth,
      `Arabic homepage overflows at ${width}px: ${JSON.stringify(dimensions)}`
    ).toBeLessThanOrEqual(dimensions.htmlClientWidth + 1);
  }
});

test('Arabic contact fields preserve RTL text and LTR email entry', async ({ page }) => {
  await page.goto('/ar/contact', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

  const email = page.locator('#enquiry-email');
  const message = page.locator('#enquiry-message');
  await expect(email).toHaveCSS('direction', 'ltr');
  await expect(message).toHaveCSS('text-align', 'right');

  await email.fill('client@example.com');
  await message.fill('نحتاج إلى منصة رقمية لإدارة طلبات العملاء.');
  await expect(email).toHaveValue('client@example.com');
  await expect(message).toHaveValue('نحتاج إلى منصة رقمية لإدارة طلبات العملاء.');
});

test('Arabic language switching preserves contact preselection on desktop and mobile', async ({ page, isMobile }) => {
  await page.goto('/ar/contact?projectType=ecommerce&engagement=product', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#enquiry-project-type')).toHaveValue('ecommerce');
  await expect(page.locator('#enquiry-engagement')).toHaveValue('product');

  if (isMobile) {
    const menuButton = page.getByRole('button', { name: 'القائمة' });
    await expect(menuButton).toBeInViewport();
    await menuButton.click();
    await page.locator('#mobile-menu-drawer').getByRole('link', { name: 'English' }).click();
  } else {
    await page.locator('#nav').getByRole('navigation', { name: 'اللغة' }).getByRole('link', { name: 'EN' }).click();
  }

  await page.waitForURL((url) =>
    url.pathname === '/en/contact' &&
    url.searchParams.get('projectType') === 'ecommerce' &&
    url.searchParams.get('engagement') === 'product'
  );
  await expect(page.locator('#enquiry-project-type')).toHaveValue('ecommerce');
  await expect(page.locator('#enquiry-engagement')).toHaveValue('product');
});

test('Arabic skip link stays within the viewport while hidden and when focused', async ({ page }) => {
  await page.goto('/ar', { waitUntil: 'domcontentloaded' });
  const skipLink = page.locator('.skip-link');
  const initial = await skipLink.boundingBox();
  expect(initial).not.toBeNull();
  expect(initial!.x).toBeGreaterThanOrEqual(0);
  expect(initial!.x + initial!.width).toBeLessThanOrEqual(await page.evaluate(() => document.documentElement.clientWidth));

  await skipLink.focus();
  await expect(skipLink).toBeInViewport();
});

test('Arabic typography, buttons and mixed-direction content preserve RTL layout', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/ar', { waitUntil: 'domcontentloaded' });

  const typography = await page.evaluate(() => {
    const label = document.querySelector<HTMLElement>('.studio-label');
    const emphasis = document.querySelector<HTMLElement>('.h-hero em');
    const faqButton = document.querySelector<HTMLElement>('#faq button');
    const serviceTitle = document.querySelector<HTMLElement>('#services .svc-row > span');
    const brand = document.querySelector<HTMLElement>('header a[aria-label="KERYTH LABS"] > span');
    const progress = document.querySelector<HTMLElement>('#process [data-testid="process-progress-track"] > div:nth-child(2)');
    const progressWidth = progress?.getBoundingClientRect().width ?? 0;
    const progressOrigin = progress ? Number.parseFloat(getComputedStyle(progress).transformOrigin) : 0;

    return {
      labelLetterSpacing: label ? getComputedStyle(label).letterSpacing : null,
      labelTextTransform: label ? getComputedStyle(label).textTransform : null,
      emphasisFontStyle: emphasis ? getComputedStyle(emphasis).fontStyle : null,
      faqTextAlign: faqButton ? getComputedStyle(faqButton).textAlign : null,
      serviceTextAlign: serviceTitle ? getComputedStyle(serviceTitle).textAlign : null,
      brandDirection: brand ? getComputedStyle(brand).direction : null,
      progressOrigin,
      progressWidth,
    };
  });

  // Chromium serializes a zero letter-spacing reset as "normal".
  expect(typography.labelLetterSpacing).toBe('normal');
  expect(typography.labelTextTransform).toBe('none');
  expect(typography.emphasisFontStyle).toBe('normal');
  expect(typography.faqTextAlign).toBe('right');
  expect(typography.serviceTextAlign).toBe('right');
  expect(typography.brandDirection).toBe('ltr');
  expect(typography.progressOrigin).toBeGreaterThan(typography.progressWidth * 0.9);

  await expect(page.locator('#faq button bdi[dir="ltr"]')).toHaveCount(1);
  await expect(page.locator('footer a[href^="mailto:"] bdi[dir="ltr"]')).toBeVisible();
  await expect(page.locator('footer a[href^="https://wa.me/"] bdi[dir="ltr"]')).toBeVisible();
  await expect(page.locator('#engagement article strong bdi[dir="auto"]').first()).toBeVisible();
  const firstPackagePrice = page.locator('#engagement article strong bdi[dir="auto"]').first();
  const rawPackagePrice = await firstPackagePrice.evaluate((element) => element.textContent ?? '');
  expect(rawPackagePrice).toContain('\u00A0DZD');
  await expect(page.locator('#engagement dl dd bdi[dir="auto"]').first()).toBeVisible();

  await page.locator('#engagement').getByRole('button', { name: 'دولياً · USD' }).click();
  await expect(page.locator('#engagement article strong bdi[dir="auto"]').first()).toContainText('$450');
});

test('Arabic FAQ isolates the Latin studio name from Arabic question punctuation', async ({ page }) => {
  await page.goto('/ar', { waitUntil: 'domcontentloaded' });
  const firstQuestion = page.locator('#faq button').first();
  const isolatedBrand = firstQuestion.locator('bdi[dir="ltr"]');

  await expect(isolatedBrand).toHaveText('KERYTH LABS');
  await expect(firstQuestion).toContainText('؟');
  await expect(isolatedBrand).toHaveAttribute('dir', 'ltr');
});
