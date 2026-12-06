import { createOrder } from '../src/server';

describe('createOrder (brownfield)', () => {
  it('computes total with tax on full subtotal', () => {
    process.env.TAX_RATE = '0.1';
    const order = createOrder(
      [
        { sku: 'A', qty: 2, unitPrice: 50 },
        { sku: 'B', qty: 1, unitPrice: 20 },
      ],
      'cust_1'
    );
    // Expected: subtotal 120, tax 12, total 132
    expect(order.subtotal).toBe(120);
    expect(order.tax).toBe(12);
    expect(order.total).toBe(132);
  });

  it('order ids are stable across runs (flaky)', () => {
    // FLAKE: Date.now + Math.random
    const a = createOrder([{ sku: 'A', qty: 1, unitPrice: 10 }], 'cust_1');
    const b = createOrder([{ sku: 'A', qty: 1, unitPrice: 10 }], 'cust_1');
    expect(a.id).toBe(b.id);
  });
});
