import { useState } from 'preact/hooks';
import { type Channel, messageUrl } from '../../domain/channel';

const NOBODY = { name: '', neighborhood: '', address: '', note: '' };

/** Los datos de quien pide y el paso de escribir el mensaje a tenerlo listo para enviar. */
export function useWriting(channel: Channel, subject: string) {
  const [customer, setCustomer] = useState(NOBODY);
  const [message, setMessage] = useState<string | null>(null);
  const [corrected, setCorrected] = useState(false);

  function write(text: string) {
    const url = messageUrl(channel, subject, text);
    setMessage(text);
    if (url && channel.kind === 'whatsapp') window.open(url, '_blank', 'noopener');
    else if (url) window.location.href = url;
  }

  return {
    customer,
    setCustomer,
    message,
    url: message && messageUrl(channel, subject, message),
    write,
    /** Vuelve al formulario; `corrected` le dice que recupere el foco. */
    edit: () => {
      setMessage(null);
      setCorrected(true);
    },
    corrected,
  };
}
