"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const globals_1 = require("@jest/globals");
const fastify_1 = __importDefault(require("fastify"));
const server_1 = __importDefault(require("../server"));
(0, globals_1.describe)('Flag API', () => {
    let app;
    (0, globals_1.beforeAll)(async () => {
        app = (0, fastify_1.default)();
        await app.register(server_1.default);
    });
    (0, globals_1.afterAll)(async () => {
        await app.close();
    });
    (0, globals_1.test)('GET /healthz returns 200', async () => {
        const res = await app.inject({ method: 'GET', url: '/healthz' });
        (0, globals_1.expect)(res.statusCode).toBe(200);
        (0, globals_1.expect)(JSON.parse(res.body)).toEqual({ status: 'ok' });
    });
    (0, globals_1.test)('POST /flags creates a flag', async () => {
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
        (0, globals_1.expect)(res.statusCode).toBe(200);
    });
});
