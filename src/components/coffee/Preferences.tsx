import { useStore } from '@nanostores/preact';
import { GRINDS, grindName, SIZES, sizeName } from '../../domain/coffee';
import { preferredGrind, preferredSize } from '../../stores/preferences';
import Choices from '../Choices';

/** Peso y molienda para todos los cafés de la tienda a la vez. Se recuerdan. */
export default function Preferences() {
  return (
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Choices
        legend="Lo compro en bolsa de"
        showLegend
        name="preferred-size"
        options={SIZES.map((value) => ({ value, label: sizeName(value) }))}
        value={useStore(preferredSize, { ssr: 'initial' })}
        onChange={(value) => preferredSize.set(value)}
      />
      <Choices
        legend="Y lo quiero"
        showLegend
        name="preferred-grind"
        options={GRINDS.map((value) => ({ value, label: grindName(value) }))}
        value={useStore(preferredGrind, { ssr: 'initial' })}
        onChange={(value) => preferredGrind.set(value)}
      />
    </div>
  );
}
