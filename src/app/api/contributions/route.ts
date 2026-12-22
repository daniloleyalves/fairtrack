import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { parseListSearchParams } from '@server/_lib/list-search-params';
import { getContributions } from '@server/contribution/queries';
import type { contributionsSchema } from '@server/contribution/response-schemas';

export const GET = createApiRoute<z.input<typeof contributionsSchema>>(
  async (req) => {
    const { searchParams } = req.nextUrl;
    return await getContributions({
      ...parseListSearchParams(searchParams),
      platformWide: searchParams.get('platformWide') === 'true',
    });
  },
);
