import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getUserDashboardData } from '@server/user/queries';
import type { userDashboardSchema } from '@server/user/response-schemas';

export const GET = createApiRoute<z.input<typeof userDashboardSchema>>(
  async () => {
    return await getUserDashboardData();
  },
);
