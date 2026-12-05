import { z } from 'zod';

/**
 * Boot configuration. Production refuses to start without an API key.
 */
export const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  CURRENCY: z.string().length(3).default('USD'),
  TAX_RATE: z.coerce.number().min(0).max(1).default(0.1),
  API_KEY: z.string().min(8).optional(),
});

/**
 * Validated application environment.
 */
export type AppEnv = z.infer<typeof EnvSchema>;

/**
 * Parse process environment and refuse to boot when it is invalid.
 * @param raw - Environment map. Defaults to `process.env`.
 * @returns The validated environment.
 */
export function loadEnv(raw: NodeJS.ProcessEnv = process.env): AppEnv {
  const parsed = EnvSchema.safeParse(raw);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment — refusing to boot: ${details}`);
  }

  const env = parsed.data;
  if (env.NODE_ENV === 'production' && !env.API_KEY) {
    throw new Error('Invalid environment — refusing to boot: API_KEY is required in production');
  }
  return env;
}
