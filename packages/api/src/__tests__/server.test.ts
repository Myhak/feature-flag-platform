import { afterAll, beforeAll, describe, expect, test } from '@jest/globals';
import Fastify from 'fastify';
import server from '../server';

describe('Flag API', () => {
  let app: Awaited<ReturnType<typeof Fastify>>;

  beforeAll(async () => {
    app = Fastify();
    await app.register(server);
  });

  afterAll(async () => {
    await app.close();
  });

  test('GET /healthz returns 200', async () => {
    const res = await app.inject({ method: 'GET', url: '/healthz' });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body)).toEqual({ status: 'ok' });
  });

  test('POST /flags creates a flag', async () => {
    const payload = {
      id: '123e4567-e89b-12d3-a456-426614174001',
      name: 'test_flag',
      variants: ['on', 'off'],
    };
    const res = await app.inject({
      method: 'POST',
      url: '/flags',
      payload,
    });
    expect(res.statusCode).toBe(200);
  });
});
