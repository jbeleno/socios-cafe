import type { Coffee } from '../src/domain/coffee';

export function coffee(overrides: Partial<Coffee> = {}): Coffee {
  return {
    id: 'clasico',
    name: 'El Clásico',
    prices: { 250: 18000, 500: 32000 },
    soldOut: false,
    limited: false,
    color: '#7A4A2B',
    ...overrides,
  };
}
