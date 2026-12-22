import { z } from 'zod';

export const fairteilerTutorialSchema = z
  .object({
    id: z.string(),
    fairteilerId: z.string(),
    title: z.string(),
    isActive: z.boolean(),
    createdAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    steps: z.array(
      z.object({
        id: z.string(),
        tutorialId: z.string(),
        title: z.string(),
        content: z.string(),
        media: z.string().nullable(),
        sortIndex: z.number(),
        createdAt: z.coerce.date(),
        updatedAt: z.coerce.date(),
      }),
    ),
  })
  .nullable();
