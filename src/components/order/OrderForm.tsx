import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import {
  type Customer,
  customerErrors,
  type DeliveryRates,
  OTHER_NEIGHBORHOOD,
} from '../../domain/order';

interface Props {
  id: string;
  rates: DeliveryRates;
  customer: Customer;
  onChange: (customer: Customer) => void;
  /** Vuelve de ver el mensaje: el botón que tenía el foco ya no está. */
  takeFocus: boolean;
  /** Solo se llama con todos los datos. */
  onSubmit: () => void;
}

/** A quién y a dónde se lleva. Nada sale del navegador hasta que la persona envía el mensaje. */
export default function OrderForm({ id, rates, customer, takeFocus, onChange, onSubmit }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    if (takeFocus) focusField('name');
  }, [takeFocus]);
  const errors = checked ? customerErrors(customer) : null;

  const focusField = (name?: string) =>
    form.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();

  function submit(event: SubmitEvent) {
    event.preventDefault();
    const missing = customerErrors(customer);
    if (!missing) {
      onSubmit();
      return;
    }
    setChecked(true);
    focusField(Object.keys(missing)[0]);
  }

  const field = (name: keyof Customer) => ({
    id: `${id}-${name}`,
    name,
    value: customer[name],
    'aria-invalid': !!errors?.[name],
    'aria-describedby': errors?.[name] ? `${id}-${name}-error` : undefined,
    onInput: (event: { currentTarget: { value: string } }) =>
      onChange({ ...customer, [name]: event.currentTarget.value }),
  });

  return (
    <form ref={form} id={id} noValidate onSubmit={submit} class="grid gap-5">
      <Field id={`${id}-name`} label="Tu nombre" error={errors?.name}>
        <input {...field('name')} autocomplete="name" />
      </Field>
      <Field id={`${id}-neighborhood`} label="Barrio en Neiva" error={errors?.neighborhood}>
        <select {...field('neighborhood')}>
          <option value="">Elige tu barrio</option>
          {[...rates.neighborhoods, OTHER_NEIGHBORHOOD].map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
      <Field id={`${id}-address`} label="Dirección" error={errors?.address}>
        <input {...field('address')} autocomplete="street-address" />
      </Field>
      <Field id={`${id}-note`} label="Nota (opcional)">
        <textarea {...field('note')} rows={2} />
      </Field>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  error?: string | undefined;
  children: ComponentChildren;
}

const Field = ({ id, label, error, children }: FieldProps) => (
  <div class="field">
    <label for={id}>{label}</label>
    {children}
    {error && (
      <p id={`${id}-error`} class="field-error">
        {error}
      </p>
    )}
  </div>
);
