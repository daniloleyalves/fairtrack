import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getFairteilerTutorialWithSteps } from '@server/tutorial/queries';
import type { fairteilerTutorialSchema } from '@server/tutorial/response-schemas';

export const GET = createApiRoute<z.input<typeof fairteilerTutorialSchema>>(
  async () => {
    return await getFairteilerTutorialWithSteps();
  },
);
