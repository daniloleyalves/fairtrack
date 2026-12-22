import { createApiRoute } from '@server/api-helpers';
import { getFairteilerTutorialWithSteps } from '@server/tutorial/queries';

export const GET = createApiRoute(async () => {
  return await getFairteilerTutorialWithSteps();
});
