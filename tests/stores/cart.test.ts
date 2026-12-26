import { beforeEach, describe, expect, it, vi } from 'vitest';

const coffee = { id: 'clasico', size: 250, grind: 'whole' } as const;
const listeners = {
  addEventListener: () => undefined,
  removeEventListener: () => undefined,
  perKey: false,
};
let storage: Record<string, string>;

/** Un módulo recién cargado es lo que recibe cada página nueva. */
async function openPage() {
  vi.resetModules();
  const { setPersistentEngine } = await import('@nanostores/persistent');
  setPersistentEngine(storage, listeners);
  const cart = await import('../../src/stores/cart');
  const preferences = await import('../../src/stores/preferences');
  return { ...cart, ...preferences };
}

beforeEach(() => {
  storage = {};
});

describe('carrito', () => {
  it('se abre al agregar y conserva los cafés al cambiar de página', async () => {
    const shop = await openPage();
    shop.addToCart(coffee);
    shop.addToCart(coffee);
    expect(shop.cartOpen.get()).toBe(true);

    const nextPage = await openPage();
    expect(nextPage.cartLines.get()).toEqual([{ ...coffee, quantity: 2 }]);
    expect(nextPage.cartCount.get()).toBe(2);
    expect(nextPage.cartOpen.get()).toBe(false);
  });

  it('cambia cantidades y se vacía', async () => {
    const shop = await openPage();
    shop.addToCart(coffee);
    shop.changeQuantity({ ...coffee, quantity: 1 }, 5);
    expect(shop.cartCount.get()).toBe(5);
    shop.clearCart();
    expect((await openPage()).cartLines.get()).toEqual([]);
  });

  it('empieza vacío si lo guardado no se puede leer', async () => {
    storage['socios-cart'] = '{roto';
    expect((await openPage()).cartLines.get()).toEqual([]);
  });
});

describe('preferencias', () => {
  it('se recuerdan entre páginas', async () => {
    const shop = await openPage();
    shop.preferredSize.set(500);
    shop.preferredGrind.set('fine');
    const nextPage = await openPage();
    expect(nextPage.preferredSize.get()).toBe(500);
    expect(nextPage.preferredGrind.get()).toBe('fine');
  });

  it('ignoran un valor que no existe', async () => {
    storage['socios-size'] = '333';
    storage['socios-grind'] = 'polvo';
    const shop = await openPage();
    expect(shop.preferredSize.get()).toBe(250);
    expect(shop.preferredGrind.get()).toBe('whole');
  });
});
