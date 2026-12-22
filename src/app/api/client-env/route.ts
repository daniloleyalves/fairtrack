import { createApiRoute } from '@server/api-helpers';
import { getClientEnvVariables } from '@/lib/services/client-env';

export const GET = createApiRoute(async () => {
  return await getClientEnvVariables();
});
