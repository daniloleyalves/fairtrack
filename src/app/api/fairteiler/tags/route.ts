import { createApiRoute } from '@server/api-helpers';
import { getTags } from '@server/fairteiler/queries';

export const GET = createApiRoute(async () => {
  return await getTags();
});
