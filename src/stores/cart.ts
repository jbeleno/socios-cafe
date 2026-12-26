// Simple cart store using nanostores for Astro
import { persistentAtom } from '@nanostores/persistent';
import { atom, computed } from 'nanostores';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  weight: string;
  grind: string;
  image: string;
}

function decodeItems(saved: string): CartItem[] {
  try {
    const items = JSON.parse(saved);
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

// Every page is a full load, so the cart lives in localStorage
export const cartItems = persistentAtom<CartItem[]>('socios-cart', [], {
  encode: JSON.stringify,
  decode: decodeItems,
});
export const cartOpen = atom(false);

export const cartTotal = computed(cartItems, (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

export const cartCount = computed(cartItems, (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);

export function addToCart(item: Omit<CartItem, 'quantity'>) {
  const current = cartItems.get();
  const existing = current.find(
    (i) => i.id === item.id && i.weight === item.weight && i.grind === item.grind
  );
  if (existing) {
    cartItems.set(
      current.map((i) =>
        i === existing ? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  } else {
    cartItems.set([...current, { ...item, quantity: 1 }]);
  }
  cartOpen.set(true);
}

export function removeFromCart(id: string, weight: string, grind: string) {
  cartItems.set(
    cartItems.get().filter(
      (i) => !(i.id === id && i.weight === weight && i.grind === grind)
    )
  );
}

export function updateQuantity(id: string, weight: string, grind: string, quantity: number) {
  if (quantity <= 0) {
    removeFromCart(id, weight, grind);
    return;
  }
  cartItems.set(
    cartItems.get().map((i) =>
      i.id === id && i.weight === weight && i.grind === grind
        ? { ...i, quantity }
        : i
    )
  );
}

export function clearCart() {
  cartItems.set([]);
}
