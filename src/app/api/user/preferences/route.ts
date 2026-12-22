import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getUserPreferences } from '@server/user/queries';
import type { userPreferencesSchema } from '@server/user/response-schemas';

export const GET = createApiRoute<z.input<typeof userPreferencesSchema>>(
  async () => {
    return await getUserPreferences();
  },
);
