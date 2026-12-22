import { createApiRoute } from '@server/api-helpers';
import { getUserDashboardData } from '@server/user/queries';

export const GET = createApiRoute(async () => {
  return await getUserDashboardData();
});
