import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getClientEnvVariables } from '@/lib/services/client-env';
import type { clientEnvSchema } from '@/lib/services/client-env-schema';

export const GET = createApiRoute<z.input<typeof clientEnvSchema>>(async () => {
  return await getClientEnvVariables();
});
