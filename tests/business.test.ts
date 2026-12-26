import { describe, expect, it } from 'vitest';
import { contact, delivery } from '../src/config/business';

/** Un número mal escrito manda los pedidos a otra persona: aquí se para antes de publicar. */
describe('datos del negocio', () => {
  it('el WhatsApp es un celular colombiano con indicativo, o está vacío', () => {
    expect(contact.whatsapp).toMatch(/^(573\d{9})?$/);
  });

  it('Instagram es solo el usuario, o está vacío', () => {
    expect(contact.instagram).toMatch(/^[\w.]{0,30}$/);
  });

  it('el correo tiene forma de correo, o está vacío', () => {
    expect(contact.email).toMatch(/^(\S+@\S+\.\S+)?$/);
  });

  it('ningún barrio se repite', () => {
    expect(new Set(delivery.neighborhoods).size).toBe(delivery.neighborhoods.length);
  });
});
