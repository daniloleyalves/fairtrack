import { createApiRoute } from '@server/api-helpers';
import { getFairteilers } from '@server/fairteiler/queries';

export const GET = createApiRoute(async () => {
  return await getFairteilers();
});
