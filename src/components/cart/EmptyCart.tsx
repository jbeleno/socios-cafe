import { useEffect, useRef } from 'preact/hooks';

/** `takeFocus`: acaba de desaparecer la última línea y, con ella, lo que tenía el foco. */
export default function EmptyCart({ takeFocus }: { takeFocus: boolean }) {
  const message = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (takeFocus) message.current?.focus();
  }, [takeFocus]);

  return (
    <div class="grid justify-items-start gap-5">
      <p ref={message} tabIndex={-1} class="text-lg outline-none">
        Aún no has elegido ningún café.
      </p>
      <a href="/tienda" class="button">
        Ver los cafés
      </a>
    </div>
  );
}
