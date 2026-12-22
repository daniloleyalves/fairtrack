import { createApiRoute } from '@server/api-helpers';
import { getOrigins } from '@server/fairteiler/queries';

export const GET = createApiRoute(async () => {
  return await getOrigins();
});
