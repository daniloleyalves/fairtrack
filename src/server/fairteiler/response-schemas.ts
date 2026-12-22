import { z } from 'zod';
import {
  dashboardBaseSchema,
  genericItemSchema,
  memberRoleSchema,
} from '../_lib/response-schemas';
import { userProfileSchema } from '../user/response-schemas';

const tagSchema = z.object({
  id: z.string(),
  name: z.string(),
  fairteilerId: z.string(),
  createdAt: z.coerce.date(),
});

const fairteilerSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  thumbnail: z.string().nullable(),
  address: z.string().nullable(),
  website: z.string().nullable(),
  geoLink: z.string().nullable(),
  geoLat: z.string(),
  geoLng: z.string(),
  disabled: z.boolean(),
  tags: z.array(tagSchema),
});

export const fairteilersSchema = z.array(fairteilerSchema);

export const activeFairteilerSchema = fairteilerSchema
  .extend({
    members: z.array(
      z.object({
        id: z.string(),
        user: userProfileSchema,
        role: memberRoleSchema,
        fairteilerId: z.string(),
      }),
    ),
  })
  .nullable();

export const tagsSchema = z.array(tagSchema).nullable();

export const genericItemsSchema = z.array(genericItemSchema);

export const companiesSchema = z.array(
  genericItemSchema.extend({
    originId: z.string().nullable(),
    originName: z.string().nullish(),
  }),
);

export const fairteilerDashboardSchema = dashboardBaseSchema.extend({
  leaderboardEntries: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      email: z.string().nullable(),
      image: z.string().nullable(),
      totalQuantity: z.number(),
    }),
  ),
});
