import { z } from 'zod';
import { memberRoleSchema } from '../_lib/response-schemas';

const contributionSchema = z.object({
  checkinId: z.string(),
  contributionDate: z.coerce.date(),
  quantity: z.number(),
  shelfLife: z.coerce.date().nullable(),
  foodTitle: z.string().nullable(),
  foodCompany: z.string().nullable(),
  foodCool: z.boolean().nullable(),
  foodAllergens: z.string().nullable(),
  foodComment: z.string().nullable(),
  categoryName: z.string().nullable(),
  categoryImage: z.string().nullable(),
  originName: z.string().nullable(),
  companyName: z.string().nullable(),
  contributorId: z.string(),
  contributorName: z.string().nullable(),
  contributorEmail: z.string().nullable(),
  contributorImage: z.string().nullable(),
  contributorIsAnonymous: z.boolean().nullable(),
  contributorRole: memberRoleSchema.nullable().optional(),
  fairteilerId: z.string(),
  fairteilerName: z.string(),
});

export const contributionsSchema = z.object({
  data: z.array(contributionSchema),
  total: z.number(),
});

export const versionHistorySchema = z.array(
  z.object({
    id: z.string(),
    checkinId: z.string(),
    fairteilerId: z.string(),
    userId: z.string(),
    authorName: z.string(),
    authorEmail: z.string(),
    prevValue: z.string(),
    newValue: z.string(),
    field: z.string(),
    changeDate: z.coerce.date(),
  }),
);
