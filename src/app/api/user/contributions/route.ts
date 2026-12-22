import { createApiRoute } from '@server/api-helpers';
import { parseListSearchParams } from '@server/_lib/list-search-params';
import { getUserContributions } from '@server/user/queries';

export const GET = createApiRoute(async (req) => {
  return await getUserContributions(
    parseListSearchParams(req.nextUrl.searchParams),
  );
});
