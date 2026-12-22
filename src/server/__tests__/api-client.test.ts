import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { apiGet } from '@/lib/api-fetch';
import * as announcementApi from '../announcement/api-client';
import * as contributionApi from '../contribution/api-client';
import * as fairteilerApi from '../fairteiler/api-client';
import * as qrCodeApi from '../qr-code/api-client';
import * as tutorialApi from '../tutorial/api-client';
import * as userApi from '../user/api-client';
import * as announcementSchemas from '../announcement/response-schemas';
import * as contributionSchemas from '../contribution/response-schemas';
import * as fairteilerSchemas from '../fairteiler/response-schemas';
import * as qrCodeSchemas from '../qr-code/response-schemas';
import * as tutorialSchemas from '../tutorial/response-schemas';
import * as userSchemas from '../user/response-schemas';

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
      fairteilerSchemas.activeFairteilerSchema,
    ],
    [
      'getFairteilers',
      fairteilerApi.getFairteilers,
      '/api/fairteilers',
      fairteilerSchemas.fairteilersSchema,
    ],
    [
      'getFairteilerDashboardData',
      fairteilerApi.getFairteilerDashboardData,
      '/api/fairteiler/dashboard',
      fairteilerSchemas.fairteilerDashboardSchema,
    ],
    [
      'getTags',
      fairteilerApi.getTags,
      '/api/fairteiler/tags',
      fairteilerSchemas.tagsSchema,
    ],
    [
      'getOrigins',
      fairteilerApi.getOrigins,
      '/api/origins',
      fairteilerSchemas.genericItemsSchema,
    ],
    [
      'getOriginsByFairteiler',
      fairteilerApi.getOriginsByFairteiler,
      '/api/fairteiler/origins',
      fairteilerSchemas.genericItemsSchema,
    ],
    [
      'getCategories',
      fairteilerApi.getCategories,
      '/api/categories',
      fairteilerSchemas.genericItemsSchema,
    ],
    [
      'getCategoriesByFairteiler',
      fairteilerApi.getCategoriesByFairteiler,
      '/api/fairteiler/categories',
      fairteilerSchemas.genericItemsSchema,
    ],
    [
      'getCompanies',
      fairteilerApi.getCompanies,
      '/api/companies',
      fairteilerSchemas.companiesSchema,
    ],
    [
      'getCompaniesByFairteiler',
      fairteilerApi.getCompaniesByFairteiler,
      '/api/fairteiler/companies',
      fairteilerSchemas.genericItemsSchema,
    ],
    [
      'getQrCodes',
      qrCodeApi.getQrCodes,
      '/api/fairteiler/qr-codes',
      qrCodeSchemas.qrCodesSchema,
    ],
    [
      'getFairteilerTutorialWithSteps',
      tutorialApi.getFairteilerTutorialWithSteps,
      '/api/fairteiler/tutorial',
      tutorialSchemas.fairteilerTutorialSchema,
    ],
    [
      'getUserProfile',
      userApi.getUserProfile,
      '/api/user/profile',
      userSchemas.userProfileSchema,
    ],
    [
      'getUserDashboardData',
      userApi.getUserDashboardData,
      '/api/user/dashboard',
      userSchemas.userDashboardSchema,
    ],
    [
      'getUserPreferences',
      userApi.getUserPreferences,
      '/api/user/preferences',
      userSchemas.userPreferencesSchema,
    ],
  ])(
    '%s fetches its route with its schema',
    async (_name, fetcher, path, schema) => {
      vi.mocked(apiGet).mockResolvedValue('result');

      await expect((fetcher as () => Promise<unknown>)()).resolves.toBe(
        'result',
      );
      expect(apiGet).toHaveBeenCalledWith(path, schema);
    },
  );

  it('getVisibleAnnouncements passes the audience', async () => {
    await announcementApi.getVisibleAnnouncements('fairteiler');

    expect(apiGet).toHaveBeenCalledWith(
      '/api/announcements',
      announcementSchemas.visibleAnnouncementsSchema,
      {
        audience: 'fairteiler',
      },
    );
  });

  it('getContributions maps options to search params', async () => {
    await contributionApi.getContributions({
      platformWide: true,
      dateRange: { from, to },
      limit: 100,
      offset: 10,
    });

    expect(apiGet).toHaveBeenCalledWith(
      '/api/contributions',
      contributionSchemas.contributionsSchema,
      {
        platformWide: true,
        from,
        to,
        limit: 100,
        offset: 10,
      },
    );
  });

  it('getContributions works without options', async () => {
    await contributionApi.getContributions();

    expect(apiGet).toHaveBeenCalledWith(
      '/api/contributions',
      contributionSchemas.contributionsSchema,
      {
        platformWide: undefined,
        from: undefined,
        to: undefined,
        limit: undefined,
        offset: undefined,
      },
    );
  });

  it('getVersionHistoryByCheckinId encodes the checkin id', async () => {
    await contributionApi.getVersionHistoryByCheckinId('a/b c');

    expect(apiGet).toHaveBeenCalledWith(
      '/api/contributions/a%2Fb%20c/version-history',
      contributionSchemas.versionHistorySchema,
    );
  });

  it('getUserContributions maps options to search params', async () => {
    await userApi.getUserContributions({ dateRange: { from, to }, limit: 5 });

    expect(apiGet).toHaveBeenCalledWith(
      '/api/user/contributions',
      contributionSchemas.contributionsSchema,
      {
        from,
        to,
        limit: 5,
        offset: undefined,
      },
    );
  });
});
