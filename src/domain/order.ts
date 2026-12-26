import type { PricedCart } from './cart';
import { grindName, sizeName } from './coffee';
import { pesos } from './money';
import { deliveryPrice, type Subscription } from './subscription';

export interface Customer {
  name: string;
  neighborhood: string;
  address: string;
  note: string;
}

export const OTHER_NEIGHBORHOOD = 'Otro barrio';

export interface DeliveryRates {
  neighborhoods: readonly string[];
  fee: number;
  otherFee: number;
}

/** Lo que cuesta llevarlo, o null si aún no se sabe a qué barrio va. */
export function deliveryFee(neighborhood: string, rates: DeliveryRates): number | null {
  if (!neighborhood) return null;
  return rates.neighborhoods.includes(neighborhood) ? rates.fee : rates.otherFee;
}

type CustomerErrors = Partial<Record<keyof Customer, string>>;

/** Qué falta para poder llevarlo, o null si está todo. */
export function customerErrors(customer: Customer): CustomerErrors | null {
  const errors: CustomerErrors = {};
  if (!customer.name.trim()) errors.name = 'Escribe tu nombre';
  if (!customer.neighborhood) errors.neighborhood = 'Elige tu barrio';
  if (!customer.address.trim()) errors.address = 'Escribe la dirección de entrega';
  return Object.keys(errors).length ? errors : null;
}

/** El pedido tal como lo lee quien lo prepara. */
export function orderMessage(cart: PricedCart, customer: Customer, fee: number): string {
  const lines = cart.lines.map(
    ({ quantity, coffee, size, grind, total }) =>
      `${quantity} × ${coffee.name}, ${sizeName(size)}, ${grindName(grind).toLowerCase()}: ${pesos(total)}`,
  );
  return join(
    ['Hola, Socios Café. Quiero hacer este pedido:'],
    lines,
    [
      `Café: ${pesos(cart.subtotal)}`,
      `Domicilio (${customer.neighborhood}): ${pesos(fee)}`,
      `Total: ${pesos(cart.subtotal + fee)}`,
    ],
    customerLines(customer),
  );
}

export function subscriptionMessage(subscription: Subscription, customer: Customer): string {
  const { plan, coffee, grams, grind, frequency } = subscription;
  return join(
    [`Hola, Socios Café. Quiero ser ${plan.name}:`],
    [
      `${coffee.name}, ${sizeName(grams)}, ${grindName(grind).toLowerCase()}`,
      frequency.name,
      `${pesos(deliveryPrice(coffee, grams, plan))} por entrega`,
    ],
    customerLines(customer),
  );
}

const customerLines = ({ name, address, neighborhood, note }: Customer) => [
  `Nombre: ${name.trim()}`,
  `Dirección: ${address.trim()}, ${neighborhood}`,
  ...(note.trim() ? [`Nota: ${note.trim()}`] : []),
];

const join = (...blocks: string[][]) => blocks.map((block) => block.join('\n')).join('\n\n');
