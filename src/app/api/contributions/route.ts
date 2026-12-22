import { createApiRoute } from '@server/api-helpers';
import { parseListSearchParams } from '@server/_lib/list-search-params';
import { getContributions } from '@server/contribution/queries';

export const GET = createApiRoute(async (req) => {
  const { searchParams } = req.nextUrl;
  return await getContributions({
    ...parseListSearchParams(searchParams),
    platformWide: searchParams.get('platformWide') === 'true',
  });
});
