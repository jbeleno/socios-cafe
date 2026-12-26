import { describe, expect, it } from 'vitest';
import { bagsFor, priceOf } from '../../src/domain/coffee';
import { canOrder, deliveryPrice, GRAMS, type Plan } from '../../src/domain/subscription';
import { coffee } from '../catalog';

const plan = (overrides: Partial<Plan> = {}): Plan => ({
  id: 'recurrente',
  name: 'Socio Recurrente',
  tagline: '',
  benefits: [],
  discount: 0,
  limitedEditions: false,
  popular: false,
  ...overrides,
});

describe('precio de cada entrega', () => {
  it('reparte los gramos en las bolsas más grandes', () => {
    expect(GRAMS.map(bagsFor)).toEqual([[250], [500], [500, 250], [500, 500]]);
  });

  it('nunca supera lo que cuesta en la tienda', () => {
    for (const grams of GRAMS) {
      expect(deliveryPrice(coffee(), grams, plan())).toBe(priceOf(coffee(), grams));
    }
  });

  it('aplica el descuento del plan', () => {
    expect(deliveryPrice(coffee(), 500, plan({ discount: 10 }))).toBe(28800);
  });
});

describe('qué café se puede pedir', () => {
  it('las ediciones limitadas, solo con el plan que las incluye', () => {
    const limited = coffee({ limited: true });
    expect(canOrder(limited, plan())).toBe(false);
    expect(canOrder(limited, plan({ limitedEditions: true }))).toBe(true);
  });

  it('nunca uno agotado', () => {
    expect(canOrder(coffee({ soldOut: true }), plan())).toBe(false);
  });
});
