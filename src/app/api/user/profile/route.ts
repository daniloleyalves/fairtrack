import { createApiRoute } from '@server/api-helpers';
import { getUserProfile } from '@server/user/queries';

export const GET = createApiRoute(async () => {
  return await getUserProfile();
});
