/**
 * One priced line on an order.
 */
export type OrderItem = {
  readonly sku: string;
  readonly qty: number;
  readonly unitPrice: number;
};

/**
 * Inputs for creating an order. Clocks are injectable so tests stay deterministic.
 */
export type CreateOrderInput = {
  readonly items: readonly OrderItem[];
  readonly customerId: string;
  readonly taxRate: number;
  readonly currency: string;
  readonly now?: () => number;
  readonly random?: () => number;
};

/**
 * Priced order returned to the route.
 */
export type Order = {
  readonly id: string;
  readonly customerId: string;
  readonly currency: string;
  readonly subtotal: number;
  readonly tax: number;
  readonly total: number;
  readonly createdAt: string;
};

/**
 * Round a money amount to cents.
 * @param amount - Unrounded currency amount.
 * @returns Amount rounded to two decimal places.
 */
function round2(amount: number): number {
  return Math.round(amount * 100) / 100;
}

/**
 * Price an order. Tax is the full subtotal times the tax rate.
 * @param input - Line items, customer, rate, currency, and optional clocks.
 * @returns The priced order.
 */
export function createOrder(input: CreateOrderInput): Order {
  const { items, customerId, taxRate, currency } = input;
  const now = input.now ?? ((): number => Date.now());
  const random = input.random ?? Math.random;

  if (!customerId || items.length === 0) {
    throw new Error('items[] and customerId required');
  }

  let subtotal = 0;
  for (const item of items) {
    if (item.qty <= 0 || item.unitPrice < 0) {
      throw new Error(`invalid line item: ${item.sku}`);
    }
    subtotal += item.qty * item.unitPrice;
  }

  const tax = round2(subtotal * taxRate);
  const total = round2(subtotal + tax);
  const ts = now();

  return {
    id: `ord_${ts}_${Math.floor(random() * 1000)}`,
    customerId,
    currency,
    subtotal: round2(subtotal),
    tax,
    total,
    createdAt: new Date(ts).toISOString(),
  };
}
