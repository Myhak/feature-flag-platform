"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_1 = __importDefault(require("fastify"));
const types_1 = require("./types");
const fastify = (0, fastify_1.default)({
    logger: true,
});
let flags = [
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
        const flag = types_1.FlagSchema.parse(request.body);
        flags.push(flag);
        request.log.info({ flagId: flag.id }, 'Flag created');
        return { id: flag.id };
    }
    catch (error) {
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
    }
    catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};
exports.default = start;
if (require.main === module) {
    start();
}
