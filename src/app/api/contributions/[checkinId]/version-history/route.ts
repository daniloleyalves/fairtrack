import { createApiRoute } from '@server/api-helpers';
import { getVersionHistoryByCheckinId } from '@server/contribution/queries';

export const GET = createApiRoute<
  Awaited<ReturnType<typeof getVersionHistoryByCheckinId>>,
  { checkinId: string }
>(async (_req, { params }) => {
  return await getVersionHistoryByCheckinId(params.checkinId);
});
