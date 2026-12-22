import { z } from 'zod';

export const visibleAnnouncementsSchema = z.array(
  z.object({
    id: z.string(),
    title: z.string(),
    message: z.string(),
    highlights: z.array(z.string()),
    linkUrl: z.string().nullable(),
    linkLabel: z.string().nullable(),
  }),
);
