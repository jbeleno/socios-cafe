import { expect, type Page } from '@playwright/test';

export const PAGES = ['/', '/tienda', '/tienda/clasico', '/club', '/nosotros', '/carrito', '/404'];

/** Falla la prueba si la página escribe un error en la consola o lanza una excepción. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) errors.push(message.text());
  });
  return () => expect(errors).toEqual([]);
}

/** Las islas llegan al HTML sin funcionar: esperar a que Astro las active. */
export const ready = (page: Page) =>
  expect(page.locator('astro-island[ssr][client="load"]')).toHaveCount(0);

export async function open(page: Page, path: string) {
  await page.goto(path);
  await ready(page);
}

export async function add(page: Page, coffee: string) {
  await page.getByRole('button', { name: `Agregar ${coffee}` }).click();
  await expect(drawer(page)).toBeVisible();
}

export const drawer = (page: Page) => page.getByRole('dialog', { name: 'Tu pedido' });

export async function fillCustomer(page: Page, neighborhood = 'Altico') {
  await page.getByLabel('Tu nombre').fill('Ana Prueba');
  await page.getByLabel('Barrio en Neiva').selectOption(neighborhood);
  await page.getByLabel('Dirección').fill('Calle 1 # 2-3');
}
