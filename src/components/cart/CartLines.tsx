import { useRef } from 'preact/hooks';
import type { CartLine, PricedCart } from '../../domain/cart';
import { grindName, sizeName } from '../../domain/coffee';
import { pesos } from '../../domain/money';
import { changeQuantity } from '../../stores/cart';
import Icon from '../Icon';

export default function CartLines({ cart }: { cart: PricedCart }) {
  const list = useRef<HTMLUListElement>(null);

  function change(line: CartLine, quantity: number) {
    changeQuantity(line, quantity);
    // El botón pulsado desaparece con su línea y el foco se perdería
    if (quantity < 1) list.current?.focus();
  }

  return (
    <>
      {cart.unavailable.length > 0 && <Unavailable lines={cart.unavailable} />}
      <ul ref={list} tabIndex={-1} aria-label="Cafés de tu pedido" class="outline-none">
        {cart.lines.map((line) => {
          const { coffee, size, grind, quantity, total } = line;
          const what = `${coffee.name}, ${sizeName(size)}, ${grindName(grind).toLowerCase()}`;
          return (
            <li
              key={`${line.id}-${size}-${grind}`}
              class="grid grid-cols-[2.25rem_1fr_auto] gap-x-4 border-b border-line py-4"
            >
              <BagThumb color={coffee.color} />
              <div>
                <p class="font-bold">{coffee.name}</p>
                <p class="text-ink-soft">
                  {sizeName(size)} · {grindName(grind).toLowerCase()}
                </p>
              </div>
              <p class="font-bold tabular-nums">{pesos(total)}</p>
              <div class="col-span-2 col-start-2 mt-1 -ml-2.5 flex items-center">
                <button
                  type="button"
                  class="icon-button"
                  aria-label={`${quantity > 1 ? 'Una bolsa menos' : 'Quitar'}: ${what}`}
                  onClick={() => change(line, quantity - 1)}
                >
                  <Icon name={quantity > 1 ? 'minus' : 'trash'} />
                </button>
                <output class="min-w-8 text-center font-bold tabular-nums">
                  {quantity}
                  <span class="sr-only"> de {what}</span>
                </output>
                <button
                  type="button"
                  class="icon-button"
                  aria-label={`Una bolsa más: ${what}`}
                  onClick={() => change(line, quantity + 1)}
                >
                  <Icon name="plus" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Unavailable({ lines }: { lines: CartLine[] }) {
  return (
    <div role="status" class="mb-2 rounded-[var(--radius-control)] bg-cream-dark p-4">
      <p>
        {lines.length === 1
          ? 'Un café de tu pedido ya no está disponible y no se incluye.'
          : `${lines.length} cafés de tu pedido ya no están disponibles y no se incluyen.`}
      </p>
      <button
        type="button"
        class="text-link min-h-11 font-semibold"
        onClick={() => lines.forEach((line) => changeQuantity(line, 0))}
      >
        Entendido
      </button>
    </div>
  );
}

function BagThumb({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 36 48" aria-hidden="true">
      <path d="M4 6h28q2 20 1 40-15 2-30 0-1-20 1-40z" fill={color} />
      <path d="M3 2q15-1 30 0v6q-15 1-30 0z" fill={color} />
      <path d="M3 2q15-1 30 0v6q-15 1-30 0z" fill="#000" opacity=".2" />
    </svg>
  );
}
