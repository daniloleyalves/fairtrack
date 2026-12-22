import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getFairteilers } from '@server/fairteiler/queries';
import type { fairteilersSchema } from '@server/fairteiler/response-schemas';

export const GET = createApiRoute<z.input<typeof fairteilersSchema>>(
  async () => {
    return await getFairteilers();
  },
);
