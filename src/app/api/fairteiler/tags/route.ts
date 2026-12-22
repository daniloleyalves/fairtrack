import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getTags } from '@server/fairteiler/queries';
import type { tagsSchema } from '@server/fairteiler/response-schemas';

export const GET = createApiRoute<z.input<typeof tagsSchema>>(async () => {
  return await getTags();
});
