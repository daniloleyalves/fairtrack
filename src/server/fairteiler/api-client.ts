import { apiGet, type ApiResult } from '@/lib/api-fetch';
import type * as queries from './queries';

export const getFairteilers = () =>
  apiGet<ApiResult<typeof queries.getFairteilers>>('/api/fairteilers');

export const getActiveFairteiler = () =>
  apiGet<ApiResult<typeof queries.getActiveFairteiler>>('/api/fairteiler');

export const getFairteilerDashboardData = () =>
  apiGet<ApiResult<typeof queries.getFairteilerDashboardData>>(
    '/api/fairteiler/dashboard',
  );

export const getTags = () =>
  apiGet<ApiResult<typeof queries.getTags>>('/api/fairteiler/tags');

export const getOrigins = () =>
  apiGet<ApiResult<typeof queries.getOrigins>>('/api/origins');

export const getOriginsByFairteiler = () =>
  apiGet<ApiResult<typeof queries.getOriginsByFairteiler>>(
    '/api/fairteiler/origins',
  );

export const getCategories = () =>
  apiGet<ApiResult<typeof queries.getCategories>>('/api/categories');

export const getCategoriesByFairteiler = () =>
  apiGet<ApiResult<typeof queries.getCategoriesByFairteiler>>(
    '/api/fairteiler/categories',
  );

export const getCompanies = () =>
  apiGet<ApiResult<typeof queries.getCompanies>>('/api/companies');

export const getCompaniesByFairteiler = () =>
  apiGet<ApiResult<typeof queries.getCompaniesByFairteiler>>(
    '/api/fairteiler/companies',
  );
