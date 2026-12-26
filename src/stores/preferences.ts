import { persistentAtom } from '@nanostores/persistent';
import { type Grind, isGrind, isSize, type Size } from '../domain/coffee';

/** Cómo compra siempre: quien no tiene molino no quiere elegirlo en cada café. */
export const preferredSize = persistentAtom<Size>('socios-size', 250, {
  encode: String,
  decode: (saved) => (isSize(Number(saved)) ? (Number(saved) as Size) : 250),
});

export const preferredGrind = persistentAtom<Grind>('socios-grind', 'whole', {
  encode: String,
  decode: (saved) => (isGrind(saved) ? saved : 'whole'),
});
