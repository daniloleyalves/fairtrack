import { apiGet } from '@/lib/api-fetch';
import { contributionsSchema } from '../contribution/response-schemas';
import type * as queries from './queries';
import {
  userDashboardSchema,
  userPreferencesSchema,
  userProfileSchema,
} from './response-schemas';

export const getUserProfile = () =>
  apiGet('/api/user/profile', userProfileSchema);

export const getUserDashboardData = () =>
  apiGet('/api/user/dashboard', userDashboardSchema);

export const getUserPreferences = () =>
  apiGet('/api/user/preferences', userPreferencesSchema);

export const getUserContributions = (
  options?: Parameters<typeof queries.getUserContributions>[0],
) =>
  apiGet('/api/user/contributions', contributionsSchema, {
    from: options?.dateRange?.from,
    to: options?.dateRange?.to,
    limit: options?.limit,
    offset: options?.offset,
  });
