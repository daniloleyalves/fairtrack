import { createApiRoute } from '@server/api-helpers';
import { getCompanies } from '@server/fairteiler/queries';

export const GET = createApiRoute(async () => {
  return await getCompanies();
});
