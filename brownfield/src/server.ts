import express from 'express';

// Brownfield: route handler owns pricing, env reads, and side effects.
const app = express();
app.use(express.json());

type OrderItem = { sku: string; qty: number; unitPrice: number };

function createOrder(items: OrderItem[], customerId: string) {
  // BUG: tax applied to qty only once instead of per-line subtotal (real defect).
  let subtotal = 0;
  for (const item of items) {
    subtotal += item.qty * item.unitPrice;
  }
  const taxRate = Number(process.env.TAX_RATE || 0.1);
  const tax = items[0] ? items[0].qty * taxRate : 0; // wrong
  const total = subtotal + tax;

  return {
    id: `ord_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    customerId,
    currency: process.env.CURRENCY || 'USD',
    subtotal,
    tax,
    total,
    createdAt: new Date().toISOString(),
    apiKeyPresent: Boolean(process.env.API_KEY),
  };
}

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    port: process.env.PORT,
    env: process.env.NODE_ENV,
  });
});

app.post('/orders', (req, res) => {
  const { items, customerId } = req.body || {};
  if (!Array.isArray(items) || !customerId) {
    res.status(400).json({ error: 'items[] and customerId required' });
    return;
  }
  const order = createOrder(items, customerId);
  res.status(201).json(order);
});

const port = Number(process.env.PORT || 3000);
if (require.main === module) {
  app.listen(port, () => {
    console.log(`listening on ${port} key=${process.env.API_KEY}`);
  });
}

export { app, createOrder };
