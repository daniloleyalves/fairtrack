import { z } from 'zod';
import { dashboardBaseSchema } from '../_lib/response-schemas';

export const userProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  avatar: z.string().nullable().default(null),
  isFirstLogin: z.boolean(),
  isAnonymous: z.boolean(),
});

export const userPreferencesSchema = z.object({
  userId: z.string(),
  formTableView: z.enum(['fast', 'wizard']),
  enableStreaks: z.boolean(),
  enableQuests: z.boolean(),
  enableAIFeedback: z.boolean(),
});

const milestoneSchema = z.object({
  id: z.string(),
  quantity: z.number(),
  isAchieved: z.boolean(),
  achievedAt: z.coerce.date().optional(),
});

export const userDashboardSchema = dashboardBaseSchema.extend({
  milestoneData: z
    .object({
      achieved: z.array(milestoneSchema),
      nextMilestone: milestoneSchema.nullable(),
    })
    .nullable(),
});
