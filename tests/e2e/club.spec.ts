import { expect, test } from '@playwright/test';
import { fillCustomer, open, watchErrors } from './shop';

test('la suscripción sale del precio de la tienda menos el descuento del plan', async ({
  page,
}) => {
  const noErrors = watchErrors(page);
  await open(page, '/club');
  const slip = page.locator('.slip');
  await expect(slip).toContainText('$28.800');
  await page.getByRole('radio', { name: 'Socio Recurrente' }).check();
  await expect(slip).toContainText('$32.000');
  await page.getByRole('radio', { name: '1 kg' }).check();
  await expect(slip).toContainText('$64.000');
  await page.getByRole('radio', { name: 'Cada semana' }).check();

  await fillCustomer(page, 'Otro barrio');
  await page.getByRole('button', { name: '¡Quiero ser Socio!' }).click();
  await expect(page.locator('pre')).toContainText('$64.000 por entrega');
  await expect(page.locator('pre')).toContainText('Cada semana');
  noErrors();
});

test('la edición limitada es solo para quien elige Socio Adicto', async ({ page }) => {
  await open(page, '/club');
  const limited = page.getByRole('radio', { name: /Edición Especial/ });
  await limited.check();
  await expect(page.locator('.slip')).toContainText('Edición Especial');
  await page.getByRole('radio', { name: 'Socio Recurrente' }).check();
  await expect(limited).toBeDisabled();
  await expect(page.locator('.slip')).not.toContainText('Edición Especial');
});
