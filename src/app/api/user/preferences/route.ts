import { createApiRoute } from '@server/api-helpers';
import { getUserPreferences } from '@server/user/queries';

export const GET = createApiRoute(async () => {
  return await getUserPreferences();
});
