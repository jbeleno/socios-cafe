import type { ComponentChildren } from 'preact';

export interface Choice<T> {
  value: T;
  label: ComponentChildren;
  disabled?: boolean;
}

interface Props<T> {
  /** Lo que se elige; la leen los lectores de pantalla, y todos si `showLegend`. */
  legend: string;
  showLegend?: boolean;
  name: string;
  options: readonly Choice<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Una caja por opción, en varias filas si no caben. */
  wrap?: boolean;
}

export default function Choices<T extends string | number>({
  legend,
  showLegend = false,
  name,
  options,
  value,
  onChange,
  wrap = false,
}: Props<T>) {
  return (
    <fieldset>
      <legend class={showLegend ? 'mb-2 font-semibold' : 'sr-only'}>{legend}</legend>
      <div class={wrap ? 'choices choices-wrap' : 'choices'}>
        {options.map((option) => (
          <label key={option.value} class="choice">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              disabled={option.disabled}
              onChange={() => onChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
