import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { add, open, PAGES, watchErrors } from './shop';

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const path of PAGES) {
  test(`${path} es accesible, cabe en la pantalla y no da errores`, async ({ page }) => {
    const noErrors = watchErrors(page);
    await open(page, path);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(await overflow(page)).toBeLessThanOrEqual(0);
    await page.setViewportSize({ width: 320, height: 640 });
    expect(await overflow(page)).toBeLessThanOrEqual(0);
    if (path !== '/404') noErrors();
  });
}

test('el cajón y el pedido con cafés son accesibles', async ({ page }) => {
  await open(page, '/tienda');
  await add(page, 'El Clásico');
  await page.waitForTimeout(300);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await open(page, '/carrito');
  await page.getByRole('button', { name: '¡Lo quiero ya!' }).click();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('ningún enlace interno lleva a una página que no existe', async ({ page, request }) => {
  const found = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const links = page.locator('a[href]');
    for (const href of await links.evaluateAll((all) => all.map((a) => a.getAttribute('href')))) {
      expect(href).not.toBe('#');
      if (href?.startsWith('/')) found.add(href);
    }
  }
  expect(found.size).toBeGreaterThan(8);
  for (const href of found) expect((await request.get(href)).status(), href).toBe(200);
});

test('los datos estructurados llevan el precio del catálogo', async ({ page }) => {
  await page.goto('/tienda/clasico');
  const json = await page.locator('script[type="application/ld+json"]').textContent();
  const [group] = JSON.parse(json ?? '[]');
  expect(group.name).toBe('El Clásico');
  expect(group.hasVariant.map((v: { offers: { price: number } }) => v.offers.price)).toEqual([
    18000, 32000,
  ]);
  expect(group.hasVariant[0].offers.priceCurrency).toBe('COP');
});
