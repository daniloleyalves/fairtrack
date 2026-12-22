import { apiGet, type ApiResult } from '@/lib/api-fetch';
import type * as queries from './queries';

export const getQrCodes = () =>
  apiGet<ApiResult<typeof queries.getQrCodes>>('/api/fairteiler/qr-codes');
