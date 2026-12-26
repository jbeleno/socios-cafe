import { useEffect, useState } from 'preact/hooks';
import type { Channel } from '../../domain/channel';
import type { Catalog } from '../../domain/coffee';
import { pesos } from '../../domain/money';
import { deliveryFee, type DeliveryRates, orderMessage } from '../../domain/order';
import { clearCart } from '../../stores/cart';
import CartLines from '../cart/CartLines';
import EmptyCart from '../cart/EmptyCart';
import { useCart } from '../cart/useCart';
import OrderForm from './OrderForm';
import { useWriting } from './useWriting';
import Written from './Written';

interface Props {
  catalog: Catalog;
  rates: DeliveryRates;
  channel: Channel;
}

export default function OrderPage({ catalog, rates, channel }: Props) {
  const { cart, isEmpty, emptied } = useCart(catalog);
  // El HTML se construye sin saber si hay pedido: mejor esperar que decir que está vacío
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const writing = useWriting(channel, 'Pedido de café');
  const { customer } = writing;

  if (!ready) return <p class="text-lg">Buscando tu pedido…</p>;

  const fee = deliveryFee(customer.neighborhood, rates);

  if (writing.message) {
    return (
      <Written
        message={writing.message}
        channel={channel}
        url={writing.url}
        onEdit={writing.edit}
        done={{
          label: 'Ya lo envié, vaciar mi pedido',
          onClick: () => {
            clearCart();
            writing.edit();
          },
        }}
      />
    );
  }

  if (isEmpty) return <EmptyCart takeFocus={emptied} />;

  return (
    <div class="grid grid-cols-1 items-start gap-x-16 gap-y-10 lg:grid-cols-[1fr_24rem]">
      <div class="grid grid-cols-1 gap-12">
        <CartLines cart={cart} />
        <section>
          <h2 class="mb-6 text-3xl">¿A dónde lo llevamos?</h2>
          <OrderForm
            id="order"
            rates={rates}
            customer={customer}
            takeFocus={writing.corrected}
            onChange={writing.setCustomer}
            onSubmit={() => writing.write(orderMessage(cart, customer, fee ?? 0))}
          />
        </section>
      </div>
      <div class="bg-cream-dark p-5 lg:sticky lg:top-24">
        <div class="slip">
          <p class="slip-row">
            Café <span>{pesos(cart.subtotal)}</span>
          </p>
          <p class="slip-row">
            Domicilio <span>{fee === null ? 'según el barrio' : pesos(fee)}</span>
          </p>
          <p class="slip-row slip-total" aria-live="polite">
            {fee === null ? 'Sin domicilio' : 'Total'}{' '}
            <span>{pesos(cart.subtotal + (fee ?? 0))}</span>
          </p>
        </div>
        <button type="submit" form="order" class="button mt-5 w-full" disabled={!cart.lines.length}>
          ¡Lo quiero ya!
        </button>
        <p class="mt-3 text-sm">Escribimos el pedido por ti. Aquí no se cobra nada.</p>
      </div>
    </div>
  );
}
