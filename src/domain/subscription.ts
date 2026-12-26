import { type Coffee, type Grind, priceOf } from './coffee';

export const GRAMS = [250, 500, 750, 1000] as const;
export type Grams = (typeof GRAMS)[number];

export const FREQUENCIES = [
  { id: 'weekly', name: 'Cada semana', per: 'semana' },
  { id: 'biweekly', name: 'Cada 15 días', per: '15 días' },
  { id: 'monthly', name: 'Cada mes', per: 'mes' },
] as const;
export type Frequency = (typeof FREQUENCIES)[number];

export interface Plan {
  id: string;
  name: string;
  tagline: string;
  benefits: string[];
  /** Porcentaje que se descuenta del precio de la tienda. */
  discount: number;
  /** Si puede pedir cafés de edición limitada. */
  limitedEditions: boolean;
  popular: boolean;
}

export interface Subscription {
  plan: Plan;
  coffee: Coffee;
  grams: Grams;
  grind: Grind;
  frequency: Frequency;
}

/** Precio de cada entrega: el de la tienda con el descuento del plan. */
export const deliveryPrice = (coffee: Coffee, grams: Grams, plan: Plan): number =>
  Math.round((priceOf(coffee, grams) * (100 - plan.discount)) / 100);

export const canOrder = (coffee: Coffee, plan: Plan): boolean =>
  !coffee.soldOut && (!coffee.limited || plan.limitedEditions);
