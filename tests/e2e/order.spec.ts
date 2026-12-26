import { expect, test } from '@playwright/test';
import { add, drawer, fillCustomer, open, watchErrors } from './shop';

test('de la tienda al pedido escrito, con su domicilio', async ({ page }) => {
  const noErrors = watchErrors(page);
  await open(page, '/tienda');
  await add(page, 'El Clásico');
  await drawer(page)
    .getByRole('button', { name: /^Una bolsa más/ })
    .click();
  await expect(drawer(page)).toContainText('$36.000');
  await drawer(page).getByRole('link', { name: '¡Lo quiero ya!' }).click();

  await expect(page).toHaveURL('/carrito');
  await fillCustomer(page);
  await page.getByRole('button', { name: '¡Lo quiero ya!' }).click();

  await expect(page.getByRole('heading', { name: 'Listo para enviar' })).toBeFocused();
  const message = page.locator('pre');
  await expect(message).toContainText('2 × El Clásico, 250 g, en grano: $36.000');
  await expect(message).toContainText('Domicilio (Altico): $3.500');
  await expect(message).toContainText('Total: $39.500');

  await page.getByRole('button', { name: 'Cambiar algo' }).click();
  await expect(page.getByLabel('Tu nombre')).toBeFocused();
  await expect(page.getByLabel('Tu nombre')).toHaveValue('Ana Prueba');
  await page.getByRole('button', { name: '¡Lo quiero ya!' }).click();

  await page.getByRole('button', { name: 'Ya lo envié, vaciar mi pedido' }).click();
  await expect(page.getByText('Aún no has elegido ningún café.')).toBeFocused();
  noErrors();
});

test('sin datos no se escribe y el foco va al primero que falta', async ({ page }) => {
  await open(page, '/tienda');
  await add(page, 'El Suave');
  await page.goto('/carrito');
  await page.getByRole('button', { name: '¡Lo quiero ya!' }).click();
  await expect(page.getByLabel('Tu nombre')).toBeFocused();
  await expect(page.getByLabel('Tu nombre')).toHaveAccessibleDescription('Escribe tu nombre');
  await page.getByLabel('Tu nombre').fill('Ana');
  await expect(page.getByText('Escribe tu nombre')).toBeHidden();
  await expect(page.locator('pre')).toHaveCount(0);
});

test('con WhatsApp configurado, el botón lo abre con el pedido', async ({ page, context }) => {
  await context.route('https://wa.me/**', (route) => route.fulfill({ body: 'WhatsApp' }));
  await page.route('/carrito', async (route) => {
    const response = await route.fetch();
    const html = (await response.text()).replace(
      '&quot;kind&quot;:[0,&quot;none&quot;]',
      '&quot;kind&quot;:[0,&quot;whatsapp&quot;],&quot;to&quot;:[0,&quot;570000000000&quot;]',
    );
    await route.fulfill({ response, body: html });
  });
  await open(page, '/tienda');
  await add(page, 'El Clásico');
  await open(page, '/carrito');
  await fillCustomer(page);
  const popup = context.waitForEvent('page');
  await page.getByRole('button', { name: '¡Lo quiero ya!' }).click();
  const url = new URL((await popup).url());
  expect(url.origin + url.pathname).toBe('https://wa.me/570000000000');
  expect(url.searchParams.get('text')).toContain('1 × El Clásico, 250 g, en grano: $18.000');
  await expect(page.getByRole('link', { name: 'Abrir WhatsApp otra vez' })).toBeVisible();
});

test('el pedido guardado se cobra al precio de hoy', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'socios-cart',
      JSON.stringify([
        {
          id: 'clasico',
          name: 'El Clásico',
          price: 1,
          weight: '250g',
          grind: 'Grano',
          quantity: 1,
        },
        { id: 'ya-no-existe', size: 250, grind: 'whole', quantity: 1 },
        { id: 'clasico', quantity: 'muchas' },
      ]),
    );
  });
  await open(page, '/carrito');
  await expect(page.getByText('Un café de tu pedido ya no está disponible')).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: 'El Clásico' })).toContainText(
    '$18.000',
  );
});
