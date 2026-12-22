import { createApiRoute } from '@server/api-helpers';
import { getActiveFairteiler } from '@server/fairteiler/queries';

export const GET = createApiRoute(async () => {
  return await getActiveFairteiler();
});
