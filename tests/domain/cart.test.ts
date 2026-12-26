import { describe, expect, it } from 'vitest';
import { addLine, type CartLine, parseCart, priceCart, setQuantity } from '../../src/domain/cart';
import { coffee } from '../catalog';

const line: CartLine = { id: 'clasico', size: 250, grind: 'whole', quantity: 1 };

describe('líneas del carrito', () => {
  it('suma cantidad al repetir el mismo café', () => {
    expect(addLine([line], line)).toEqual([{ ...line, quantity: 2 }]);
  });

  it('separa por peso y molienda', () => {
    const lines = addLine(addLine([line], { ...line, size: 500 }), { ...line, grind: 'fine' });
    expect(lines).toHaveLength(3);
  });

  it('quita la línea al llegar a cero y no pasa de 99', () => {
    expect(setQuantity([line, { ...line, size: 500 }], line, 0)).toEqual([{ ...line, size: 500 }]);
    expect(setQuantity([line], line, 100)).toEqual([{ ...line, quantity: 99 }]);
  });
});

describe('precios', () => {
  it('salen del catálogo de hoy', () => {
    const cart = priceCart(
      [{ ...line, quantity: 3 }],
      [coffee({ prices: { 250: 19000, 500: 1 } })],
    );
    expect(cart).toMatchObject({ subtotal: 57000 });
  });

  it('aparta lo agotado y lo que ya no se vende', () => {
    const gone = { ...line, id: 'retirado' };
    const cart = priceCart([line, gone], [coffee({ soldOut: true })]);
    expect(cart).toEqual({ lines: [], unavailable: [line, gone], subtotal: 0 });
  });
});

describe('carrito guardado', () => {
  it('entiende el de la primera versión', () => {
    const saved = [
      {
        id: 'suave',
        name: 'El Suave',
        price: 1,
        quantity: 2,
        weight: '500g',
        grind: 'Molienda Fina',
      },
      { id: 'clasico', name: 'El Clásico', price: 1, quantity: 1, weight: '250g', grind: 'Grano' },
    ];
    expect(parseCart(JSON.stringify(saved))).toEqual([
      { id: 'suave', size: 500, grind: 'fine', quantity: 2 },
      line,
    ]);
  });

  it('recupera lo que escribe', () => {
    expect(parseCart(JSON.stringify([line]))).toEqual([line]);
  });

  it.each([
    '{roto',
    'null',
    '{"id":1}',
    '[null, 3, {"id":1}]',
    JSON.stringify([{ ...line, quantity: 0 }]),
    JSON.stringify([{ ...line, quantity: 1.5 }]),
    JSON.stringify([{ ...line, size: 300 }]),
    JSON.stringify([{ ...line, grind: 'constructor' }]),
  ])('descarta lo que no se puede leer: %s', (saved) => {
    expect(parseCart(saved)).toEqual([]);
  });
});
