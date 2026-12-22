import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { parseListSearchParams } from '@server/_lib/list-search-params';
import { getUserContributions } from '@server/user/queries';
import type { contributionsSchema } from '@server/contribution/response-schemas';

export const GET = createApiRoute<z.input<typeof contributionsSchema>>(
  async (req) => {
    return await getUserContributions(
      parseListSearchParams(req.nextUrl.searchParams),
    );
  },
);
