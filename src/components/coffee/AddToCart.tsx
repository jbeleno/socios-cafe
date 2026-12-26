import { useStore } from '@nanostores/preact';
import { useEffect, useState } from 'preact/hooks';
import {
  type Coffee,
  type Grind,
  GRINDS,
  grindName,
  type Size,
  SIZES,
  sizeName,
} from '../../domain/coffee';
import { pesos } from '../../domain/money';
import { addToCart } from '../../stores/cart';
import { preferredGrind, preferredSize } from '../../stores/preferences';
import Choices from '../Choices';

export default function AddToCart({ coffee }: { coffee: Coffee }) {
  const [size, setSize] = usePreferred<Size>(useStore(preferredSize, { ssr: 'initial' }));
  const [grind, setGrind] = usePreferred<Grind>(useStore(preferredGrind, { ssr: 'initial' }));

  if (coffee.soldOut) return <p class="font-bold">Agotado por ahora</p>;

  return (
    <div class="grid gap-3">
      <Choices
        legend={`Peso de ${coffee.name}`}
        name={`${coffee.id}-size`}
        options={SIZES.map((value) => ({
          value,
          label: (
            <>
              {sizeName(value)} <strong class="block text-lg">{pesos(coffee.prices[value])}</strong>
            </>
          ),
        }))}
        value={size}
        onChange={setSize}
      />
      <Choices
        legend={`Molienda de ${coffee.name}`}
        name={`${coffee.id}-grind`}
        options={GRINDS.map((value) => ({ value, label: grindName(value) }))}
        value={grind}
        onChange={setGrind}
      />
      <button
        type="button"
        class="button"
        onClick={() => addToCart({ id: coffee.id, size, grind })}
      >
        Agregar <span class="sr-only">{coffee.name}</span>
      </button>
    </div>
  );
}

/** Empieza en la preferencia de la tienda y vuelve a ella cada vez que cambia. */
function usePreferred<T>(preferred: T) {
  const [value, setValue] = useState(preferred);
  useEffect(() => setValue(preferred), [preferred]);
  return [value, setValue] as const;
}
