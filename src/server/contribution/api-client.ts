import { apiGet } from '@/lib/api-fetch';
import type * as queries from './queries';
import { contributionsSchema, versionHistorySchema } from './response-schemas';

export const getContributions = (
  options?: Parameters<typeof queries.getContributions>[0],
) =>
  apiGet('/api/contributions', contributionsSchema, {
    platformWide: options?.platformWide,
    from: options?.dateRange?.from,
    to: options?.dateRange?.to,
    limit: options?.limit,
    offset: options?.offset,
  });

export const getVersionHistoryByCheckinId = (checkinId: string) =>
  apiGet(
    `/api/contributions/${encodeURIComponent(checkinId)}/version-history`,
    versionHistorySchema,
  );
