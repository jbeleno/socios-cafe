import { type CollectionEntry, getCollection } from 'astro:content';
import type { Coffee } from '../domain/coffee';
import type { Plan } from '../domain/subscription';

export type CoffeeEntry = CollectionEntry<'coffees'>;

export async function getCoffees(): Promise<CoffeeEntry[]> {
  const coffees = await getCollection('coffees');
  return coffees.sort((a, b) => a.data.order - b.data.order);
}

/** La parte del café que viaja al navegador. */
export const toCoffee = ({ id, data }: CoffeeEntry): Coffee => ({
  id,
  name: data.name,
  prices: data.prices,
  soldOut: data.soldOut,
  limited: data.limited,
  color: data.bag.paper,
});

export const getCatalog = async (): Promise<Coffee[]> => (await getCoffees()).map(toCoffee);

export const getFaq = async () => (await getCollection('faq')).map(({ data }) => data);

export async function getPlans(): Promise<[Plan, ...Plan[]]> {
  const [first, ...rest] = await getCollection('plans');
  if (!first) throw new Error('src/content/plans.yaml no tiene ningún plan');
  const toPlan = ({ id, data }: CollectionEntry<'plans'>) => ({ id, ...data });
  return [toPlan(first), ...rest.map(toPlan)];
}
