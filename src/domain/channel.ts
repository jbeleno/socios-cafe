/** Por dónde llega un pedido al negocio. */
export type Channel = { kind: 'whatsapp' | 'email'; to: string } | { kind: 'none' };

interface Contact {
  whatsapp: string;
  email: string;
}

export function orderChannel({ whatsapp, email }: Contact): Channel {
  if (whatsapp) return { kind: 'whatsapp', to: whatsapp };
  if (email) return { kind: 'email', to: email };
  return { kind: 'none' };
}

/** Enlace que abre la aplicación con el mensaje escrito, o null si no hay por dónde. */
export function messageUrl(channel: Channel, subject: string, message: string): string | null {
  switch (channel.kind) {
    case 'whatsapp':
      return `https://wa.me/${channel.to}?text=${encodeURIComponent(message)}`;
    case 'email':
      return `mailto:${channel.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        // RFC 6068: los saltos de línea de un correo son CRLF
        message.replaceAll('\n', '\r\n'),
      )}`;
    case 'none':
      return null;
  }
}
