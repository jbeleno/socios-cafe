export const SIZES = [250, 500] as const;
export const GRINDS = ['whole', 'fine'] as const;

export type Size = (typeof SIZES)[number];
export type Grind = (typeof GRINDS)[number];

/** Lo que el carrito y el Club necesitan saber de un café. */
export interface Coffee {
  id: string;
  name: string;
  prices: Record<Size, number>;
  soldOut: boolean;
  limited: boolean;
  /** Color de su bolsa. */
  color: string;
}

export type Catalog = readonly Coffee[];

const GRIND_NAMES: Record<Grind, string> = { whole: 'En grano', fine: 'Molienda fina' };

export const grindName = (grind: Grind): string => GRIND_NAMES[grind];
export const sizeName = (size: number): string => (size < 1000 ? `${size} g` : `${size / 1000} kg`);

export const isSize = (value: unknown): value is Size => SIZES.includes(value as Size);
export const isGrind = (value: unknown): value is Grind => GRINDS.includes(value as Grind);

/** Bolsas que suman esos gramos, con las más grandes posibles, que salen más baratas. */
export function bagsFor(grams: number): Size[] {
  const bags: Size[] = [];
  let left = grams;
  for (const size of [...SIZES].reverse()) {
    for (; left >= size; left -= size) bags.push(size);
  }
  return bags;
}

export const priceOf = (coffee: Coffee, grams: number): number =>
  bagsFor(grams).reduce((sum, size) => sum + coffee.prices[size], 0);
