import { beforeEach, describe, expect, it, vi } from 'vitest';

const coffee = { id: 'huila', name: 'Huila', price: 18000, weight: '250g', grind: 'Grano', image: '☕' };
const listeners = { addEventListener() {}, removeEventListener() {}, perKey: false };
let storage: Record<string, string>;

/** Un módulo recién cargado es lo que recibe cada página nueva. */
async function openPage() {
  vi.resetModules();
  const { setPersistentEngine } = await import('@nanostores/persistent');
  setPersistentEngine(storage, listeners);
  return import('../src/stores/cart');
}

describe('carrito guardado', () => {
  beforeEach(() => {
    storage = {};
  });

  it('conserva los productos al cambiar de página', async () => {
    const shop = await openPage();
    shop.addToCart(coffee);
    shop.addToCart(coffee);

    const nextPage = await openPage();
    expect(nextPage.cartItems.get()).toEqual([{ ...coffee, quantity: 2 }]);
    expect(nextPage.cartTotal.get()).toBe(36000);
    expect(nextPage.cartOpen.get()).toBe(false);
  });

  it('empieza vacío si lo guardado no se puede leer', async () => {
    storage['socios-cart'] = '{roto';
    expect((await openPage()).cartItems.get()).toEqual([]);

    storage['socios-cart'] = '{"id":1}';
    expect((await openPage()).cartItems.get()).toEqual([]);
  });
});
