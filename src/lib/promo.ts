// Promo codes are only known to the server, so they don't show up in the page's JavaScript.
// Each takes a fixed amount off every pack in the cart.
const PROMO_CODES: Record<string, { discountCentsPerPack: number }> = {
  TCCVALDE: { discountCentsPerPack: 200 },
};

export type Promo = { code: string; discountCentsPerPack: number };

export function findPromo(value: unknown): Promo | null {
  if (typeof value !== "string") return null;
  const code = value.trim().toUpperCase();
  const promo = PROMO_CODES[code];
  return promo ? { code, ...promo } : null;
}
