/// <reference types="jest" />
import { createOrder } from '../src/services/orderService';

describe('createOrder', () => {
  it('computes tax on the full subtotal', () => {
    const order = createOrder({
      items: [
        { sku: 'A', qty: 2, unitPrice: 50 },
        { sku: 'B', qty: 1, unitPrice: 20 },
      ],
      customerId: 'cust_1',
      taxRate: 0.1,
      currency: 'USD',
      now: () => 1_700_000_000_000,
      random: () => 0.42,
    });

    expect(order.subtotal).toBe(120);
    expect(order.tax).toBe(12);
    expect(order.total).toBe(132);
    expect(order.id).toBe('ord_1700000000000_420');
  });

  it('keeps order ids stable when the clock is injected', () => {
    const input = {
      items: [{ sku: 'A', qty: 1, unitPrice: 10 }],
      customerId: 'cust_1',
      taxRate: 0.1,
      currency: 'USD',
      now: () => 42,
      random: () => 0.1,
    };

    expect(createOrder(input).id).toBe(createOrder(input).id);
  });

  it('rejects an empty item list', () => {
    expect(() =>
      createOrder({
        items: [],
        customerId: 'cust_1',
        taxRate: 0.1,
        currency: 'USD',
      })
    ).toThrow(/required/);
  });
});
