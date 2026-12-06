import express from 'express';
import { loadEnv } from './config/env';
import type { AppEnv } from './config/env';
import { createOrdersRouter } from './routes/orders';

/**
 * Build the HTTP app from validated config.
 * @param env - Boot environment. Defaults to the current process environment.
 * @returns The Express application.
 */
export function createApp(env: AppEnv = loadEnv()): express.Express {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({
      ok: true,
      port: env.PORT,
      env: env.NODE_ENV,
      currency: env.CURRENCY,
    });
  });

  app.use(createOrdersRouter(env));
  return app;
}

if (require.main === module) {
  const env = loadEnv();
  createApp(env).listen(env.PORT, () => {
    console.log(`listening on ${env.PORT} (${env.NODE_ENV})`);
  });
}
