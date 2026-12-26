import { useEffect, useRef, useState } from 'preact/hooks';
import type { Channel } from '../../domain/channel';

const EXPLANATION: Record<Channel['kind'], string> = {
  whatsapp: 'Abrimos WhatsApp con este mensaje escrito. Dale enviar para que nos llegue.',
  email: 'Abrimos tu correo con este mensaje escrito. Dale enviar para que nos llegue.',
  none: 'Copia este mensaje o compártelo con Socios Café: hasta que lo envíes, no lo recibe nadie.',
};
const REOPEN = { whatsapp: 'Abrir WhatsApp otra vez', email: 'Abrir el correo otra vez' };

interface Props {
  message: string;
  channel: Channel;
  /** Enlace que abre el canal con el mensaje, si lo hay. */
  url: string | null;
  onEdit: () => void;
  done?: { label: string; onClick: () => void };
}

/** El mensaje ya escrito, con todas las formas de hacerlo llegar. */
export default function Written({ message, channel, url, onEdit, done }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState<boolean | null>(null);
  useEffect(() => heading.current?.focus(), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  // Cerrar el menú de compartir sin elegir nada también rechaza la promesa
  const share = () => navigator.share({ text: message }).catch(() => undefined);

  return (
    <div class="grid max-w-xl gap-6">
      <div>
        <h2 ref={heading} tabIndex={-1} class="mb-3 text-3xl outline-none">
          Listo para enviar
        </h2>
        <p class="text-lg">{EXPLANATION[channel.kind]}</p>
      </div>
      <pre class="slip font-body whitespace-pre-wrap">{message}</pre>
      <div class="flex flex-wrap gap-3">
        {url && channel.kind !== 'none' && (
          <a href={url} target="_blank" rel="noopener" class="button">
            {REOPEN[channel.kind]}
          </a>
        )}
        <button type="button" class={url ? 'button button-plain' : 'button'} onClick={copy}>
          Copiar
        </button>
        {'share' in navigator && (
          <button type="button" class="button button-plain" onClick={share}>
            Compartir
          </button>
        )}
      </div>
      <p role="status" class="font-semibold empty:hidden">
        {copied === true && 'Copiado.'}
        {copied === false && 'No se pudo copiar. Selecciona el texto y cópialo a mano.'}
      </p>
      <p class="flex flex-wrap gap-x-8 gap-y-1">
        <button type="button" class="text-link min-h-11 font-semibold" onClick={onEdit}>
          Cambiar algo
        </button>
        {done && (
          <button type="button" class="text-link min-h-11 font-semibold" onClick={done.onClick}>
            {done.label}
          </button>
        )}
      </p>
    </div>
  );
}
