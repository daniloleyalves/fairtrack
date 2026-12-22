import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getFairteilerDashboardData } from '@server/fairteiler/queries';
import type { fairteilerDashboardSchema } from '@server/fairteiler/response-schemas';

export const GET = createApiRoute<z.input<typeof fairteilerDashboardSchema>>(
  async () => {
    return await getFairteilerDashboardData();
  },
);
