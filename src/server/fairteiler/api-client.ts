import { apiGet } from '@/lib/api-fetch';
import {
  activeFairteilerSchema,
  companiesSchema,
  fairteilerDashboardSchema,
  fairteilersSchema,
  genericItemsSchema,
  tagsSchema,
} from './response-schemas';

export const getFairteilers = () =>
  apiGet('/api/fairteilers', fairteilersSchema);

export const getActiveFairteiler = () =>
  apiGet('/api/fairteiler', activeFairteilerSchema);

export const getFairteilerDashboardData = () =>
  apiGet('/api/fairteiler/dashboard', fairteilerDashboardSchema);

export const getTags = () => apiGet('/api/fairteiler/tags', tagsSchema);

export const getOrigins = () => apiGet('/api/origins', genericItemsSchema);

export const getOriginsByFairteiler = () =>
  apiGet('/api/fairteiler/origins', genericItemsSchema);

export const getCategories = () =>
  apiGet('/api/categories', genericItemsSchema);

export const getCategoriesByFairteiler = () =>
  apiGet('/api/fairteiler/categories', genericItemsSchema);

export const getCompanies = () => apiGet('/api/companies', companiesSchema);

export const getCompaniesByFairteiler = () =>
  apiGet('/api/fairteiler/companies', genericItemsSchema);
