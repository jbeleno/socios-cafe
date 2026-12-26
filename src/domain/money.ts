const format = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

/** Pesos colombianos: 18000 → «$18.000». */
export const pesos = (amount: number): string => `$${format.format(amount)}`;
