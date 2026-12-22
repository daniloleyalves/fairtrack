import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getCompanies } from '@server/fairteiler/queries';
import type { companiesSchema } from '@server/fairteiler/response-schemas';

export const GET = createApiRoute<z.input<typeof companiesSchema>>(async () => {
  return await getCompanies();
});
