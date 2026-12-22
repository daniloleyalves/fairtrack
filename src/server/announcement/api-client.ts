import { apiGet, type ApiResult } from '@/lib/api-fetch';
import type { AnnouncementAudience } from './dal';
import type * as queries from './queries';

export const getVisibleAnnouncements = (audience: AnnouncementAudience) =>
  apiGet<ApiResult<typeof queries.getVisibleAnnouncements>>(
    '/api/announcements',
    { audience },
  );
