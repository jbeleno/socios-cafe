import { useStore } from '@nanostores/preact';
import { cartCount, cartOpen } from '../../stores/cart';
import Icon from '../Icon';

const bags = (count: number) => (count === 1 ? '1 bolsa' : `${count} bolsas`);

/** Es un enlace al pedido; con JavaScript, además, abre el cajón sin salir de la página. */
export default function CartButton({ opensDrawer }: { opensDrawer: boolean }) {
  const count = useStore(cartCount, { ssr: () => 0 });

  function open(event: MouseEvent) {
    if (!opensDrawer || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    cartOpen.set(true);
  }

  return (
    <a
      href="/carrito"
      onClick={open}
      class="-mr-3 flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] px-3 font-semibold hover:bg-cream-dark"
    >
      <Icon name="bag" />
      Pedido
      {count > 0 && (
        <span
          key={count}
          class="bump grid h-6 min-w-6 place-items-center rounded-full bg-leaf px-1.5 text-sm font-bold text-cream"
        >
          <span aria-hidden="true">{count}</span>
          <span class="sr-only">, {bags(count)}</span>
        </span>
      )}
    </a>
  );
}
