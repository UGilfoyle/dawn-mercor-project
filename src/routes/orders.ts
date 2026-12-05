import { Router } from 'express';
import type { AppEnv } from '../config/env';
import { createOrder, type OrderItem } from '../services/orderService';

/**
 * Narrow an unknown JSON value to an order line.
 * @param value - One element from the request body.
 * @returns Whether the value is an order line.
 */
function isOrderItem(value: unknown): value is OrderItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const item = value as { sku?: unknown; qty?: unknown; unitPrice?: unknown };
  return typeof item.sku === 'string' && typeof item.qty === 'number' && typeof item.unitPrice === 'number';
}

/**
 * Build the orders router. Pricing stays in the service; this only adapts HTTP.
 * @param env - Validated environment used for tax rate and currency.
 * @returns An Express router mounted at `/orders`.
 */
export function createOrdersRouter(env: AppEnv): Router {
  const router = Router();

  router.post('/orders', (req, res) => {
    try {
      const body = (req.body ?? {}) as { items?: unknown; customerId?: unknown };
      const rawItems = Array.isArray(body.items) ? body.items : [];
      const items = rawItems.filter(isOrderItem);
      if (items.length !== rawItems.length) {
        throw new Error('items[] and customerId required');
      }
      const order = createOrder({
        items,
        customerId: typeof body.customerId === 'string' ? body.customerId : '',
        taxRate: env.TAX_RATE,
        currency: env.CURRENCY,
      });
      res.status(201).json(order);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'bad request';
      res.status(400).json({ error: message });
    }
  });

  return router;
}
