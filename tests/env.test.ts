/// <reference types="jest" />
import { loadEnv } from '../src/config/env';

describe('loadEnv', () => {
  it('uses safe defaults outside production', () => {
    const env = loadEnv({ NODE_ENV: 'test' });

    expect(env.NODE_ENV).toBe('test');
    expect(env.PORT).toBe(3000);
    expect(env.CURRENCY).toBe('USD');
    expect(env.TAX_RATE).toBe(0.1);
    expect(env.API_KEY).toBeUndefined();
  });

  it('refuses to boot production without an API key', () => {
    expect(() => loadEnv({ NODE_ENV: 'production' })).toThrow(/API_KEY is required in production/);
  });

  it('boots production when the API key is present', () => {
    const env = loadEnv({ NODE_ENV: 'production', API_KEY: '12345678' });

    expect(env.API_KEY).toBe('12345678');
  });

  it('refuses a tax rate outside 0 to 1', () => {
    expect(() => loadEnv({ NODE_ENV: 'test', TAX_RATE: '2' })).toThrow(/refusing to boot/);
  });
});
