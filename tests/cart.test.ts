import { beforeEach, describe, expect, it } from 'vitest';
import {
  addToCart,
  cartCount,
  cartItems,
  cartOpen,
  cartTotal,
  clearCart,
  removeFromCart,
  updateQuantity,
} from '../src/stores/cart';

const coffee = { id: 'huila', name: 'Huila', price: 18000, weight: '250g', grind: 'Grano', image: '☕' };

describe('carrito', () => {
  beforeEach(() => {
    clearCart();
    cartOpen.set(false);
  });

  it('suma cantidad al repetir el mismo producto y abre el carrito', () => {
    addToCart(coffee);
    addToCart(coffee);

    expect(cartItems.get()).toEqual([{ ...coffee, quantity: 2 }]);
    expect(cartCount.get()).toBe(2);
    expect(cartTotal.get()).toBe(36000);
    expect(cartOpen.get()).toBe(true);
  });

  it('separa líneas por peso y molienda', () => {
    addToCart(coffee);
    addToCart({ ...coffee, weight: '500g', price: 34000 });
    addToCart({ ...coffee, grind: 'Molienda Fina' });

    expect(cartItems.get()).toHaveLength(3);
    expect(cartTotal.get()).toBe(70000);
  });

  it('quita la línea al llegar a cero o al eliminarla', () => {
    addToCart(coffee);
    addToCart({ ...coffee, weight: '500g' });

    updateQuantity('huila', '250g', 'Grano', 0);
    expect(cartItems.get()).toHaveLength(1);

    removeFromCart('huila', '500g', 'Grano');
    expect(cartItems.get()).toEqual([]);
  });
});
