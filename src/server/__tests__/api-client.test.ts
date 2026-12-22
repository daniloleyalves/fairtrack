import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { apiGet } from '@/lib/api-fetch';
import * as announcementApi from '../announcement/api-client';
import * as contributionApi from '../contribution/api-client';
import * as fairteilerApi from '../fairteiler/api-client';
import * as qrCodeApi from '../qr-code/api-client';
import * as tutorialApi from '../tutorial/api-client';
import * as userApi from '../user/api-client';

vi.mock('@/lib/api-fetch', () => ({ apiGet: vi.fn() }));

const from = new Date('2026-01-01T00:00:00.000Z');
const to = new Date('2026-02-01T00:00:00.000Z');

beforeEach(() => {
  vi.clearAllMocks();
});

describe('api clients', () => {
  it.each([
    [
      'getActiveFairteiler',
      fairteilerApi.getActiveFairteiler,
      '/api/fairteiler',
    ],
    ['getFairteilers', fairteilerApi.getFairteilers, '/api/fairteilers'],
    [
      'getFairteilerDashboardData',
      fairteilerApi.getFairteilerDashboardData,
      '/api/fairteiler/dashboard',
    ],
    ['getTags', fairteilerApi.getTags, '/api/fairteiler/tags'],
    ['getOrigins', fairteilerApi.getOrigins, '/api/origins'],
    [
      'getOriginsByFairteiler',
      fairteilerApi.getOriginsByFairteiler,
      '/api/fairteiler/origins',
    ],
    ['getCategories', fairteilerApi.getCategories, '/api/categories'],
    [
      'getCategoriesByFairteiler',
      fairteilerApi.getCategoriesByFairteiler,
      '/api/fairteiler/categories',
    ],
    ['getCompanies', fairteilerApi.getCompanies, '/api/companies'],
    [
      'getCompaniesByFairteiler',
      fairteilerApi.getCompaniesByFairteiler,
      '/api/fairteiler/companies',
    ],
    ['getQrCodes', qrCodeApi.getQrCodes, '/api/fairteiler/qr-codes'],
    [
      'getFairteilerTutorialWithSteps',
      tutorialApi.getFairteilerTutorialWithSteps,
      '/api/fairteiler/tutorial',
    ],
    ['getUserProfile', userApi.getUserProfile, '/api/user/profile'],
    [
      'getUserDashboardData',
      userApi.getUserDashboardData,
      '/api/user/dashboard',
    ],
    ['getUserPreferences', userApi.getUserPreferences, '/api/user/preferences'],
  ])('%s fetches its route', async (_name, fetcher, path) => {
    vi.mocked(apiGet).mockResolvedValue('result');

    await expect((fetcher as () => Promise<unknown>)()).resolves.toBe('result');
    expect(apiGet).toHaveBeenCalledWith(path);
  });

  it('getVisibleAnnouncements passes the audience', async () => {
    await announcementApi.getVisibleAnnouncements('fairteiler');

    expect(apiGet).toHaveBeenCalledWith('/api/announcements', {
      audience: 'fairteiler',
    });
  });

  it('getContributions maps options to search params', async () => {
    await contributionApi.getContributions({
      platformWide: true,
      dateRange: { from, to },
      limit: 100,
      offset: 10,
    });

    expect(apiGet).toHaveBeenCalledWith('/api/contributions', {
      platformWide: true,
      from,
      to,
      limit: 100,
      offset: 10,
    });
  });

  it('getContributions works without options', async () => {
    await contributionApi.getContributions();

    expect(apiGet).toHaveBeenCalledWith('/api/contributions', {
      platformWide: undefined,
      from: undefined,
      to: undefined,
      limit: undefined,
      offset: undefined,
    });
  });

  it('getVersionHistoryByCheckinId encodes the checkin id', async () => {
    await contributionApi.getVersionHistoryByCheckinId('a/b c');

    expect(apiGet).toHaveBeenCalledWith(
      '/api/contributions/a%2Fb%20c/version-history',
    );
  });

  it('getUserContributions maps options to search params', async () => {
    await userApi.getUserContributions({ dateRange: { from, to }, limit: 5 });

    expect(apiGet).toHaveBeenCalledWith('/api/user/contributions', {
      from,
      to,
      limit: 5,
      offset: undefined,
    });
  });
});
