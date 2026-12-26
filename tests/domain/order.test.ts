import { describe, expect, it } from 'vitest';
import { priceCart } from '../../src/domain/cart';
import { messageUrl, orderChannel } from '../../src/domain/channel';
import {
  customerErrors,
  deliveryFee,
  orderMessage,
  subscriptionMessage,
} from '../../src/domain/order';
import { FREQUENCIES } from '../../src/domain/subscription';
import { coffee } from '../catalog';

const ana = { name: 'Ana Ríos', neighborhood: 'Altico', address: 'Calle 8 # 5-20', note: '' };
const rates = { neighborhoods: ['Centro', 'Altico'], fee: 3500, otherFee: 5000 };

describe('domicilio', () => {
  it.each([
    ['', null],
    ['Altico', 3500],
    ['Otro barrio', 5000],
  ])('«%s» cuesta %s', (neighborhood, fee) => {
    expect(deliveryFee(neighborhood, rates)).toBe(fee);
  });
});

describe('datos de quien pide', () => {
  it('la nota es lo único opcional', () => {
    expect(customerErrors(ana)).toBeNull();
    const empty = { name: ' ', neighborhood: '', address: '', note: '' };
    expect(Object.keys(customerErrors(empty) ?? {})).toEqual(['name', 'neighborhood', 'address']);
  });
});

describe('mensaje del pedido', () => {
  it('lleva todo lo que hace falta para prepararlo', () => {
    const cart = priceCart(
      [
        { id: 'clasico', size: 250, grind: 'whole', quantity: 2 },
        { id: 'clasico', size: 500, grind: 'fine', quantity: 1 },
      ],
      [coffee()],
    );
    expect(orderMessage(cart, { ...ana, note: 'Tocar fuerte' }, 3500)).toBe(
      [
        'Hola, Socios Café. Quiero hacer este pedido:',
        '',
        '2 × El Clásico, 250 g, en grano: $36.000',
        '1 × El Clásico, 500 g, molienda fina: $32.000',
        '',
        'Café: $68.000',
        'Domicilio (Altico): $3.500',
        'Total: $71.500',
        '',
        'Nombre: Ana Ríos',
        'Dirección: Calle 8 # 5-20, Altico',
        'Nota: Tocar fuerte',
      ].join('\n'),
    );
  });

  it('el de la suscripción dice plan, café, cada cuánto y precio', () => {
    const plan = {
      id: 'adicto',
      name: 'Socio Adicto',
      tagline: '',
      benefits: [],
      discount: 10,
      limitedEditions: true,
      popular: true,
    };
    const subscription = {
      plan,
      coffee: coffee(),
      grams: 1000,
      grind: 'whole',
      frequency: FREQUENCIES[1],
    } as const;
    expect(subscriptionMessage(subscription, ana)).toBe(
      [
        'Hola, Socios Café. Quiero ser Socio Adicto:',
        '',
        'El Clásico, 1 kg, en grano',
        'Cada 15 días',
        '$57.600 por entrega',
        '',
        'Nombre: Ana Ríos',
        'Dirección: Calle 8 # 5-20, Altico',
      ].join('\n'),
    );
  });
});

describe('canal', () => {
  const message = 'Uno & dos\n#3';

  it('prefiere WhatsApp, después el correo', () => {
    expect(orderChannel({ whatsapp: '573001234567', email: 'a@b.co' }).kind).toBe('whatsapp');
    expect(orderChannel({ whatsapp: '', email: 'a@b.co' }).kind).toBe('email');
    expect(orderChannel({ whatsapp: '', email: '' }).kind).toBe('none');
  });

  it('el enlace conserva el mensaje entero', () => {
    const whatsapp = messageUrl({ kind: 'whatsapp', to: '573001234567' }, 'Pedido', message);
    expect(new URL(whatsapp ?? '').searchParams.get('text')).toBe(message);
    expect(messageUrl({ kind: 'email', to: 'a@b.co' }, 'Pedido', message)).toBe(
      'mailto:a@b.co?subject=Pedido&body=Uno%20%26%20dos%0D%0A%233',
    );
    expect(messageUrl({ kind: 'none' }, 'Pedido', message)).toBeNull();
  });
});
