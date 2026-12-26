import { persistentAtom } from '@nanostores/persistent';
import { atom, computed } from 'nanostores';
import { addLine, type CartLine, parseCart, setQuantity } from '../domain/cart';

/** Vive en localStorage: cada página de la web se carga entera. */
export const cartLines = persistentAtom<CartLine[]>('socios-cart', [], {
  encode: JSON.stringify,
  decode: parseCart,
});
export const cartOpen = atom(false);

export const cartCount = computed(cartLines, (lines) =>
  lines.reduce((sum, line) => sum + line.quantity, 0),
);

export function addToCart(line: Omit<CartLine, 'quantity'>) {
  cartLines.set(addLine(cartLines.get(), line));
  cartOpen.set(true);
}

export const changeQuantity = (line: CartLine, quantity: number) =>
  cartLines.set(setQuantity(cartLines.get(), line, quantity));

export const clearCart = () => cartLines.set([]);
