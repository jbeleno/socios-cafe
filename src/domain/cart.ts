import { type Catalog, type Coffee, type Grind, isGrind, isSize, type Size } from './coffee';

/** Una línea guardada. El nombre y el precio salen del catálogo, para que nunca sean viejos. */
export interface CartLine {
  id: string;
  size: Size;
  grind: Grind;
  quantity: number;
}

export interface PricedLine extends CartLine {
  coffee: Coffee;
  total: number;
}

export interface PricedCart {
  lines: PricedLine[];
  /** Líneas de cafés que se agotaron o que ya no se venden. */
  unavailable: CartLine[];
  subtotal: number;
}

const MAX_QUANTITY = 99;

const isSameLine = (a: CartLine, b: CartLine) =>
  a.id === b.id && a.size === b.size && a.grind === b.grind;

export function addLine(lines: readonly CartLine[], added: Omit<CartLine, 'quantity'>): CartLine[] {
  const line = { ...added, quantity: 1 };
  const existing = lines.find((other) => isSameLine(other, line));
  return existing ? setQuantity(lines, existing, existing.quantity + 1) : [...lines, line];
}

/** Con cero o menos, la línea se quita. */
export function setQuantity(
  lines: readonly CartLine[],
  line: CartLine,
  quantity: number,
): CartLine[] {
  if (quantity <= 0) return lines.filter((other) => !isSameLine(other, line));
  const next = Math.min(quantity, MAX_QUANTITY);
  return lines.map((other) => (isSameLine(other, line) ? { ...other, quantity: next } : other));
}

export function priceCart(lines: readonly CartLine[], catalog: Catalog): PricedCart {
  const cart: PricedCart = { lines: [], unavailable: [], subtotal: 0 };
  for (const line of lines) {
    const coffee = catalog.find((c) => c.id === line.id && !c.soldOut);
    if (!coffee) {
      cart.unavailable.push(line);
      continue;
    }
    const total = coffee.prices[line.size] * line.quantity;
    cart.lines.push({ ...line, coffee, total });
    cart.subtotal += total;
  }
  return cart;
}

/** Lee lo guardado en el navegador, que puede ser de otra versión o estar dañado. */
export function parseCart(saved: string): CartLine[] {
  try {
    const items: unknown = JSON.parse(saved);
    return Array.isArray(items) ? items.map(parseLine).filter((line) => line !== null) : [];
  } catch {
    return [];
  }
}

// Así guardaba el tamaño y la molienda la primera versión de la tienda
const FIRST_VERSION: Record<string, Size | Grind> = {
  '250g': 250,
  '500g': 500,
  Grano: 'whole',
  'Molienda Fina': 'fine',
};

function parseLine(item: unknown): CartLine | null {
  if (typeof item !== 'object' || item === null) return null;
  const saved = item as Record<string, unknown>;
  const size = saved.size ?? FIRST_VERSION[String(saved.weight)];
  const grind = isGrind(saved.grind) ? saved.grind : FIRST_VERSION[String(saved.grind)];
  const { id, quantity } = saved;
  if (typeof id !== 'string' || !isSize(size) || !isGrind(grind)) return null;
  if (!Number.isInteger(quantity) || (quantity as number) < 1) return null;
  return { id, size, grind, quantity: Math.min(quantity as number, MAX_QUANTITY) };
}
