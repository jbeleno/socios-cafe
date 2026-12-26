import { useStore } from '@nanostores/preact';
import { useRef } from 'preact/hooks';
import { priceCart } from '../../domain/cart';
import type { Catalog } from '../../domain/coffee';
import { cartLines } from '../../stores/cart';

/** El pedido con los precios de hoy. `emptied`: tenía cafés y se quedó sin ninguno. */
export function useCart(catalog: Catalog) {
  const cart = priceCart(useStore(cartLines, { ssr: 'initial' }), catalog);
  const isEmpty = !cart.lines.length && !cart.unavailable.length;
  const hadLines = useRef(false);
  if (!isEmpty) hadLines.current = true;
  return { cart, isEmpty, emptied: isEmpty && hadLines.current };
}
