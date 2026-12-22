import { apiGet } from '@/lib/api-fetch';
import type { AnnouncementAudience } from './dal';
import { visibleAnnouncementsSchema } from './response-schemas';

export const getVisibleAnnouncements = (audience: AnnouncementAudience) =>
  apiGet('/api/announcements', visibleAnnouncementsSchema, { audience });
