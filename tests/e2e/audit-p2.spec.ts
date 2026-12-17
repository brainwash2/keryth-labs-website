import { expect, test } from '@playwright/test';

test('desktop Hero actions follow the supporting copy and clear the 3D artwork zone', async ({ page, isMobile }) => {
  test.skip(isMobile, 'This geometry regression targets desktop and laptop breakpoints.');

  for (const locale of ['en', 'fr'] as const) {
    for (const width of [1024, 1280] as const) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${locale}`);
      await page.evaluate(async () => {
        if (document.fonts?.ready) await document.fonts.ready;
      });

      const subtitle = page.getByTestId('hero-subtitle');
      const actions = page.getByTestId('hero-actions');
      const heading = page.locator('#top h1');
      await expect(subtitle).toBeVisible();
      await expect(actions).toBeVisible();
      await expect.poll(() => actions.evaluate((element) => getComputedStyle(element).opacity)).toBe('1');

      const subtitleBox = await subtitle.boundingBox();
      const actionsBox = await actions.boundingBox();
      const headingBox = await heading.boundingBox();
      if (!subtitleBox || !actionsBox || !headingBox) {
        throw new Error('Hero copy, CTA and heading must have measurable bounds.');
      }

      expect(Math.abs(actionsBox.x - subtitleBox.x)).toBeLessThanOrEqual(1);
      expect(actionsBox.y).toBeGreaterThanOrEqual(subtitleBox.y + subtitleBox.height + 12);
      expect(headingBox.x + headingBox.width).toBeLessThanOrEqual(width / 2);
    }
  }
});

test('contact notice describes preparation followed by review and send in both locales', async ({ page }) => {
  for (const locale of ['en', 'fr'] as const) {
    await page.goto(`/${locale}/contact`);
    const contact = page.locator('#contact');
    if (locale === 'en') {
      await expect(contact).toContainText('In the review step, choose Send enquiry to submit it.');
    } else {
      await expect(contact).toContainText('À l’étape de vérification, choisissez « Envoyer la demande » pour la transmettre.');
    }
  }
});

test('French contact details and package prices stay consistently localized', async ({ page }) => {
  await page.goto('/fr/contact');
  const contact = page.locator('#contact');
  await expect(contact).toContainText('Algérie · clientèle locale et internationale');
  await expect(contact).toContainText('Français · Anglais');
  await expect(contact).not.toContainText('English');
  await expect(contact).not.toContainText('Local & international');

  await page.goto('/fr/pricing');
  await expect(page.locator('#engagement')).toContainText('À partir de 180 000 DZD');
});

test('muted copy, placeholders and project borders meet the revised contrast tokens', async ({ page }) => {
  await page.goto('/en/contact');
  const values = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    const input = document.querySelector<HTMLInputElement>('#enquiry-name');
    const placeholder = input ? getComputedStyle(input, '::placeholder').color : '';
    const footerWordmark = document.querySelector<HTMLElement>('.f-word');
    const stroke = footerWordmark ? getComputedStyle(footerWordmark).webkitTextStrokeColor : '';

    const parseHex = (value: string) => {
      const clean = value.trim().replace('#', '');
      return [0, 2, 4].map((offset) => parseInt(clean.slice(offset, offset + 2), 16));
    };
    const luminance = (rgb: number[]) => {
      const channel = rgb.map((value) => value / 255).map((value) =>
        value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
      );
      return 0.2126 * channel[0] + 0.7152 * channel[1] + 0.0722 * channel[2];
    };
    const contrast = (foreground: string, background: string) => {
      const a = luminance(parseHex(foreground));
      const b = luminance(parseHex(background));
      const [lighter, darker] = a >= b ? [a, b] : [b, a];
      return (lighter + 0.05) / (darker + 0.05);
    };
    return {
      grayOnCoal: contrast(styles.getPropertyValue('--gray'), styles.getPropertyValue('--coal')),
      dimOnCoal: contrast(styles.getPropertyValue('--dim'), styles.getPropertyValue('--coal')),
      placeholder,
      inputBorder: input ? getComputedStyle(input).borderTopColor : '',
      footerStroke: stroke,
    };
  });
  expect(values.grayOnCoal).toBeGreaterThanOrEqual(4.5);
  expect(values.dimOnCoal).toBeGreaterThanOrEqual(4.5);
  expect(values.placeholder).toContain('150, 144, 135');
  expect(values.inputBorder).toContain('0.22');
  expect(values.footerStroke).toContain('0.82');
});

test('portfolio project imagery preserves the native 16:10 source capture across all work surfaces', async ({ page }) => {
  const ratioOf = async (selector: string) => {
    const ratio = await page.locator(selector).evaluate((element) => {
      const [width, height] = getComputedStyle(element).aspectRatio.split('/').map(Number);
      return width / height;
    });
    expect(ratio).toBeCloseTo(16 / 10, 3);
  };

  await page.goto('/en');
  await ratioOf('#project-02 .proj-media');

  await page.goto('/en/work');
  await ratioOf('#work article a[aria-label="Read case study: RADIA STORE"]');

  await page.goto('/en/work/abc-store');
  await ratioOf('main > div.relative');
});
