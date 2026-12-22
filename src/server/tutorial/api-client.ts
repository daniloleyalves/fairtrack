import { apiGet, type ApiResult } from '@/lib/api-fetch';
import type * as queries from './queries';

export const getFairteilerTutorialWithSteps = () =>
  apiGet<ApiResult<typeof queries.getFairteilerTutorialWithSteps>>(
    '/api/fairteiler/tutorial',
  );
