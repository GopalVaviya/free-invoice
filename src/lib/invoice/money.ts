const CENTS_FACTOR = 100;

/** Convert a decimal amount to integer cents for safe arithmetic. */
export function toCents(amount: number): number {
  if (!Number.isFinite(amount)) return 0;
  return Math.round(amount * CENTS_FACTOR);
}

/** Convert integer cents back to a decimal amount. */
export function fromCents(cents: number): number {
  return cents / CENTS_FACTOR;
}

/** Multiply quantity × unit price using cent-based rounding. */
export function multiplyMoney(quantity: number, unitPrice: number): number {
  if (!Number.isFinite(quantity) || !Number.isFinite(unitPrice)) return 0;
  return fromCents(Math.round(quantity * toCents(unitPrice)));
}

/** Add multiple money amounts safely. */
export function sumMoney(...amounts: number[]): number {
  const totalCents = amounts.reduce((sum, amount) => sum + toCents(amount), 0);
  return fromCents(totalCents);
}

/** Subtract b from a safely. */
export function subtractMoney(a: number, b: number): number {
  return fromCents(toCents(a) - toCents(b));
}

/** Calculate percentage of an amount. */
export function percentOf(amount: number, percent: number): number {
  const amountCents = toCents(amount);
  const resultCents = Math.round((amountCents * percent) / 100);
  return fromCents(resultCents);
}

/** Ensure amount is never negative for display. */
export function clampMoney(amount: number): number {
  return fromCents(Math.max(0, toCents(amount)));
}
