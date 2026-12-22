import { apiGet } from '@/lib/api-fetch';
import { fairteilerTutorialSchema } from './response-schemas';

export const getFairteilerTutorialWithSteps = () =>
  apiGet('/api/fairteiler/tutorial', fairteilerTutorialSchema);
