import { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { announcement } from '@server/db/schema';
import { getVisibleAnnouncements } from '@server/announcement/queries';

const searchSchema = z.object({
  audience: z.enum(announcement.audience.enumValues),
});

export const GET = createApiRoute(async (req) => {
  const { audience } = searchSchema.parse(
    Object.fromEntries(req.nextUrl.searchParams),
  );
  return await getVisibleAnnouncements(audience);
});
