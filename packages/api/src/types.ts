import { z } from 'zod';

export const SegmentRule = z.object({
  attribute: z.string(),
  operator: z.enum(['=', '!=', 'in', 'notIn', '>', '<']),
  value: z.union([z.string(), z.number(), z.boolean(), z.array(z.string())]),
});

export const FlagSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(3),
  description: z.string().optional(),
  enabled: z.boolean().default(true),
  variants: z.array(z.string()).min(1),
  rules: z.array(SegmentRule).optional(),
  createdAt: z.date().default(() => new Date()),
});

export type Flag = z.infer<typeof FlagSchema>;
