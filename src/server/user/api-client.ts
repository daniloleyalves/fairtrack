import { apiGet, type ApiResult } from '@/lib/api-fetch';
import type * as queries from './queries';

export const getUserProfile = () =>
  apiGet<ApiResult<typeof queries.getUserProfile>>('/api/user/profile');

export const getUserDashboardData = () =>
  apiGet<ApiResult<typeof queries.getUserDashboardData>>('/api/user/dashboard');

export const getUserPreferences = () =>
  apiGet<ApiResult<typeof queries.getUserPreferences>>('/api/user/preferences');

export const getUserContributions = (
  options?: Parameters<typeof queries.getUserContributions>[0],
) =>
  apiGet<ApiResult<typeof queries.getUserContributions>>(
    '/api/user/contributions',
    {
      from: options?.dateRange?.from,
      to: options?.dateRange?.to,
      limit: options?.limit,
      offset: options?.offset,
    },
  );
