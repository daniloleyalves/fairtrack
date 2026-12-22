import { z } from 'zod';

export const memberRoleSchema = z.enum([
  'owner',
  'member',
  'viewer',
  'employee',
  'guest',
  'disabled',
]);

export const itemStatusSchema = z.enum(['active', 'pending', 'disabled']);

export const genericItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  status: itemStatusSchema.optional(),
});

const distributionSchema = z.object({
  name: z.string(),
  data: z.array(
    z.object({
      position: z.number(),
      value: z.number(),
      description: z.string(),
    }),
  ),
});

export const dashboardBaseSchema = z.object({
  keyFigures: z.array(
    z.object({
      value: z.number(),
      description: z.string(),
      color: z.enum(['primary', 'default']),
      unit: z.string().optional(),
    }),
  ),
  categoryDistribution: distributionSchema,
  originDistribution: distributionSchema,
  recentContributions: z.array(
    z.object({
      id: z.string(),
      date: z.coerce.date(),
      title: z.string().nullable(),
      quantity: z.number(),
      category: z.object({ name: z.string(), image: z.string().nullable() }),
    }),
  ),
  calendarData: z.array(z.object({ value: z.string(), quantity: z.number() })),
});
