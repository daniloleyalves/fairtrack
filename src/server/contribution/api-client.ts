import { apiGet, type ApiResult } from '@/lib/api-fetch';
import type * as queries from './queries';

export const getContributions = (
  options?: Parameters<typeof queries.getContributions>[0],
) =>
  apiGet<ApiResult<typeof queries.getContributions>>('/api/contributions', {
    platformWide: options?.platformWide,
    from: options?.dateRange?.from,
    to: options?.dateRange?.to,
    limit: options?.limit,
    offset: options?.offset,
  });

export const getVersionHistoryByCheckinId = (checkinId: string) =>
  apiGet<ApiResult<typeof queries.getVersionHistoryByCheckinId>>(
    `/api/contributions/${encodeURIComponent(checkinId)}/version-history`,
  );
