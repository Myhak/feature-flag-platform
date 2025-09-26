"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlagSchema = exports.SegmentRule = void 0;
const zod_1 = require("zod");
exports.SegmentRule = zod_1.z.object({
    attribute: zod_1.z.string(),
    operator: zod_1.z.enum(['=', '!=', 'in', 'notIn', '>', '<']),
    value: zod_1.z.union([zod_1.z.string(), zod_1.z.number(), zod_1.z.boolean(), zod_1.z.array(zod_1.z.string())]),
});
exports.FlagSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    name: zod_1.z.string().min(3),
    description: zod_1.z.string().optional(),
    enabled: zod_1.z.boolean().default(true),
    variants: zod_1.z.array(zod_1.z.string()).min(1),
    rules: zod_1.z.array(exports.SegmentRule).optional(),
    createdAt: zod_1.z.date().default(() => new Date()),
});
