import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getVersionHistoryByCheckinId } from '@server/contribution/queries';
import type { versionHistorySchema } from '@server/contribution/response-schemas';

export const GET = createApiRoute<
  z.input<typeof versionHistorySchema>,
  { checkinId: string }
>(async (_req, { params }) => {
  return await getVersionHistoryByCheckinId(params.checkinId);
});
