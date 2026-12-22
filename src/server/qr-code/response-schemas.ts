import { z } from 'zod';

export const qrCodesSchema = z.array(
  z.object({
    id: z.string(),
    token: z.string(),
    label: z.string().nullable(),
    createdAt: z.coerce.date(),
    guestAccessView: z.object({ id: z.string(), name: z.string() }).nullable(),
  }),
);
