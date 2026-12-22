import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getOrigins } from '@server/fairteiler/queries';
import type { genericItemsSchema } from '@server/fairteiler/response-schemas';

export const GET = createApiRoute<z.input<typeof genericItemsSchema>>(
  async () => {
    return await getOrigins();
  },
);
