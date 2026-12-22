import { createApiRoute } from '@server/api-helpers';
import { getQrCodes } from '@server/qr-code/queries';

export const GET = createApiRoute(async () => {
  return await getQrCodes();
});
