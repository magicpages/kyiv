// Kyiv-specific checks, run by @magicpages/theme-qa next to the shared ones.
// They cover what the shared suite can't know: the homepage sections built
// from tagged pages, the booking path, and the settings that change markup.

import { test, expect } from '@magicpages/theme-qa/test';

const DEFAULTS = { portrait_shape: 'Arch', post_ending: 'Booking box', phone: '+44 20 7946 0000' };
const SHAPE_CLASS = {
  Arch: 'portrait--arch',
  Rounded: 'portrait--rounded',
  Rectangle: 'portrait--rectangle',
  Circle: 'portrait--circle',
  'Original (no crop)': 'portrait--original',
};

const setting = (profile, key) => profile.custom?.[key] ?? DEFAULTS[key];
const pathOf = (manifest, id) => manifest.pages.find((p) => p.id === id).path;

test.describe('homepage', () => {
  test.beforeEach(async ({ page, manifest }) => {
    await page.goto(`${manifest.url}/`);
  });

  test('shows every section, in order, from its tagged page', async ({ page }) => {
    const order = await page.$$eval('main#main > section', (sections) =>
      sections.map(
        (s) =>
          s.id ||
          [...s.classList].find((c) => ['hero', 'strip', 'quote'].includes(c)) ||
          s.className,
      ),
    );
    const expected = ['hero', 'strip', 'audience', 'quote', 'services', 'steps', 'about', 'faq'];
    expect(order.slice(0, expected.length)).toEqual(expected);
    expect(order).toContain('contact');
  });

  test('the hero headline keeps the italic set in the editor', async ({ page }) => {
    await expect(page.locator('.hero h1 em')).toHaveText('Find your calm again.');
  });

  test('the booking button sits in the header and the hero, with the same link', async ({
    page,
  }) => {
    const header = page.locator('.site-header a.pill-deep');
    const hero = page.locator('.hero .hero-book');
    await expect(header).toHaveAttribute('href', /\/contact\/$/);
    await expect(hero).toHaveAttribute('href', /\/contact\/$/);
    await expect(header).toHaveText('Book a session');
  });

  test('"Is this you" numbers every item of the list', async ({ page }) => {
    const items = page.locator('#audience li');
    await expect(items).toHaveCount(6);
    const marker = await items.first().evaluate((li) => getComputedStyle(li, '::before').content);
    expect(marker).not.toBe('none');
  });

  test('services show one row per product card, with the button on the row', async ({ page }) => {
    const rows = page.locator('#services .kg-product-card');
    await expect(rows).toHaveCount(3);
    for (const row of await rows.all()) {
      const rowBox = await row.boundingBox();
      const buttonBox = await row.locator('a.kg-product-card-button').boundingBox();
      expect(buttonBox.x + buttonBox.width).toBeLessThanOrEqual(rowBox.x + rowBox.width + 1);
      expect(buttonBox.y).toBeGreaterThanOrEqual(rowBox.y - 1);
      expect(buttonBox.y + buttonBox.height).toBeLessThanOrEqual(rowBox.y + rowBox.height + 1);
    }
  });

  test('the portrait follows the portrait_shape setting', async ({ page, profile }) => {
    const expected = SHAPE_CLASS[setting(profile, 'portrait_shape')];
    await expect(page.locator('.hero .portrait')).toHaveClass(new RegExp(`\\b${expected}\\b`));
    await expect(page.locator('#about .portrait')).toHaveClass(new RegExp(`\\b${expected}\\b`));
  });

  test('the phone shows only when it is set', async ({ page, profile }) => {
    const phone = setting(profile, 'phone');
    const links = page.locator('#contact a[href^="tel:"]');
    if (phone) {
      await expect(links).toHaveCount(1);
      await expect(links).toHaveAttribute('href', `tel:${phone.replaceAll(' ', '')}`);
    } else {
      await expect(links).toHaveCount(0);
    }
  });

  test('the footer shows the contact page and the footer note', async ({ page }) => {
    await expect(page.locator('.footer-contact')).toContainText('By appointment');
    await expect(page.locator('.footer-note')).toContainText('closed');
  });
});

test('a post ends the way post_ending says', async ({ page, manifest, profile }) => {
  await page.goto(`${manifest.url}${pathOf(manifest, 'post')}`);
  const ending = setting(profile, 'post_ending');
  const booking = page.locator('article aside a.pill-light');
  const signup = page.locator('article .theme-cta form[data-members-form]');
  await expect(booking).toHaveCount(ending === 'Booking box' ? 1 : 0);
  await expect(signup).toHaveCount(ending === 'Newsletter sign-up' ? 1 : 0);
});
