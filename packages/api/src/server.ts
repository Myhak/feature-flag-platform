import Fastify from 'fastify';
import { FlagSchema, type Flag } from './types';

const fastify = Fastify({
  logger: true, // ✅ исправлено
});

// ✅ Добавлено createdAt
let flags: Flag[] = [
  {
    id: '123e4567-e89b-12d3-a456-426614174000',
    name: 'new_checkout',
    variants: ['control', 'v2'],
    enabled: true,
    createdAt: new Date(),
  },
];

fastify.post('/flags', async (request, reply) => {
  try {
    const flag = FlagSchema.parse(request.body);
    flags.push(flag);
    request.log.info({ flagId: flag.id }, 'Flag created');
    return { id: flag.id };
  } catch (error) {
    request.log.error(error);
    return reply.code(400).send({ error: 'Invalid flag data' });
  }
});

fastify.get('/flags/active', async () => {
  return flags.filter(f => f.enabled);
});

fastify.get('/healthz', async () => {
  return { status: 'ok' };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

export default start;

if (require.main === module) {
  start();
}
