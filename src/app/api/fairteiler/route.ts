import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getActiveFairteiler } from '@server/fairteiler/queries';
import type { activeFairteilerSchema } from '@server/fairteiler/response-schemas';

export const GET = createApiRoute<z.input<typeof activeFairteilerSchema>>(
  async () => {
    return await getActiveFairteiler();
  },
);
