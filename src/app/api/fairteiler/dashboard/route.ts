import { createApiRoute } from '@server/api-helpers';
import { getFairteilerDashboardData } from '@server/fairteiler/queries';

export const GET = createApiRoute(async () => {
  return await getFairteilerDashboardData();
});
