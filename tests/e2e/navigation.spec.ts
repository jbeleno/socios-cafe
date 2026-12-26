import { expect, test } from '@playwright/test';
import { add, drawer, open } from './shop';

test('el cajón se maneja con el teclado y devuelve el foco', async ({ page }) => {
  await open(page, '/tienda');
  const button = page.getByRole('link', { name: /^Pedido/ });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(drawer(page)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(drawer(page)).toBeHidden();
  await expect(button).toBeFocused();
});

test('quitar un café no pierde el foco', async ({ page }) => {
  await open(page, '/tienda');
  await add(page, 'El Clásico');
  await page.keyboard.press('Escape');
  await add(page, 'El Suave');
  await drawer(page)
    .getByRole('button', { name: /^Quitar: El Clásico/ })
    .click();
  await expect(drawer(page).getByRole('listitem')).toHaveCount(1);
  await expect(drawer(page).getByRole('list')).toBeFocused();
  await drawer(page)
    .getByRole('button', { name: /^Quitar: El Suave/ })
    .click();
  await expect(drawer(page).getByText('Aún no has elegido ningún café.')).toBeFocused();
});

test('el peso y la molienda elegidos valen para todos y se recuerdan', async ({ page }) => {
  await open(page, '/tienda');
  await page.getByRole('radio', { name: '500 g', exact: true }).check();
  await page
    .getByRole('group', { name: 'Y lo quiero' })
    .getByRole('radio', { name: 'Molienda fina' })
    .check();
  await open(page, '/tienda/suave');
  await expect(page.getByRole('radio', { name: /^500 g/ })).toBeChecked();
  await add(page, 'El Suave');
  await expect(drawer(page)).toContainText('500 g · molienda fina');
  await expect(drawer(page)).toContainText('$36.000');
});

test('el pedido se ve al momento en otra pestaña', async ({ page, context }) => {
  const other = await context.newPage();
  await open(other, '/');
  await open(page, '/tienda');
  await add(page, 'El Clásico');
  await expect(other.getByRole('link', { name: /^Pedido/ })).toContainText('1 bolsa');
});
