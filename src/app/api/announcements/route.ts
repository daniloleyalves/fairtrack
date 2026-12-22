import { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { announcement } from '@server/db/schema';
import { getVisibleAnnouncements } from '@server/announcement/queries';
import type { visibleAnnouncementsSchema } from '@server/announcement/response-schemas';

const searchSchema = z.object({
  audience: z.enum(announcement.audience.enumValues),
});

export const GET = createApiRoute<z.input<typeof visibleAnnouncementsSchema>>(
  async (req) => {
    const { audience } = searchSchema.parse(
      Object.fromEntries(req.nextUrl.searchParams),
    );
    return await getVisibleAnnouncements(audience);
  },
);
