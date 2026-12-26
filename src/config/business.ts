/** Lo que cambia cuando cambia el negocio. Es el único sitio donde tocarlo. */

export const contact = {
  /** Celular con indicativo y sin signos: '573001234567'. Vacío: la web no ofrece WhatsApp. */
  whatsapp: '',
  /** Usuario de Instagram, sin @. Vacío: no se muestra el enlace. */
  instagram: '',
  /** Correo que alguien lea. Vacío: no se muestra. */
  email: '',
};

export const delivery = {
  city: 'Neiva',
  /** Barrios con tarifa conocida, en el orden en que se muestran. */
  neighborhoods: [
    'Centro',
    'Altico',
    'Canaima',
    'Las Palmas',
    'El Jardín',
    'Santa Isabel',
    'Los Mártires',
    'La Gaitana',
    'El Limonar',
    'Eduardo Santos',
    'Quirinal',
    'La Toma',
  ],
  fee: 3500,
  /** Barrios que no están en la lista. */
  otherFee: 5000,
};
