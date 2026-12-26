import { useStore } from '@nanostores/preact';
import { useEffect, useRef } from 'preact/hooks';
import type { Catalog } from '../../domain/coffee';
import { pesos } from '../../domain/money';
import { cartOpen } from '../../stores/cart';
import Icon from '../Icon';
import CartLines from './CartLines';
import EmptyCart from './EmptyCart';
import { useCart } from './useCart';
import './drawer.css';

export default function CartDrawer({ catalog }: { catalog: Catalog }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = useStore(cartOpen);
  const { cart, isEmpty, emptied } = useCart(catalog);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  const close = () => cartOpen.set(false);

  return (
    <dialog
      ref={dialog}
      class="drawer"
      aria-labelledby="drawer-title"
      onClose={close}
      onClick={(event) => event.target === dialog.current && close()}
    >
      <div class="flex h-full flex-col">
        <div class="flex items-center justify-between py-3 pr-3 pl-6">
          <h2 id="drawer-title" class="text-3xl">
            Tu pedido
          </h2>
          <button type="button" class="icon-button" aria-label="Cerrar" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        {isEmpty ? (
          <div class="px-6 pt-4">
            <EmptyCart takeFocus={emptied} />
          </div>
        ) : (
          <>
            <div class="flex-1 overflow-y-auto overscroll-contain px-6">
              <CartLines cart={cart} />
            </div>
            <div class="border-t-2 border-ink px-6 pt-4 pb-6">
              <p class="flex items-baseline justify-between text-lg font-bold">
                Subtotal <span class="tabular-nums">{pesos(cart.subtotal)}</span>
              </p>
              <p class="mb-4 text-ink-soft">El domicilio se suma en el siguiente paso.</p>
              <a href="/carrito" class="button w-full" onClick={close}>
                ¡Lo quiero ya!
              </a>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
