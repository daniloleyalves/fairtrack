import type { z } from 'zod';
import { createApiRoute } from '@server/api-helpers';
import { getQrCodes } from '@server/qr-code/queries';
import type { qrCodesSchema } from '@server/qr-code/response-schemas';

export const GET = createApiRoute<z.input<typeof qrCodesSchema>>(async () => {
  return await getQrCodes();
});
