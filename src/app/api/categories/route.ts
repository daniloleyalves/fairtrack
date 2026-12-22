import { createApiRoute } from '@server/api-helpers';
import { getCategories } from '@server/fairteiler/queries';

export const GET = createApiRoute(async () => {
  return await getCategories();
});
