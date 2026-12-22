import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { NextRequest } from 'next/server';
import { AuthError } from '@server/api-helpers';
import * as fairteilerQueries from '@server/fairteiler/queries';
import * as qrCodeQueries from '@server/qr-code/queries';
import * as tutorialQueries from '@server/tutorial/queries';
import * as userQueries from '@server/user/queries';
import * as clientEnv from '@/lib/services/client-env';
import { GET as getCategoriesRoute } from '../categories/route';
import { GET as getClientEnvRoute } from '../client-env/route';
import { GET as getCompaniesRoute } from '../companies/route';
import { GET as getFairteilerCategoriesRoute } from '../fairteiler/categories/route';
import { GET as getFairteilerCompaniesRoute } from '../fairteiler/companies/route';
import { GET as getFairteilerDashboardRoute } from '../fairteiler/dashboard/route';
import { GET as getFairteilerOriginsRoute } from '../fairteiler/origins/route';
import { GET as getQrCodesRoute } from '../fairteiler/qr-codes/route';
import { GET as getActiveFairteilerRoute } from '../fairteiler/route';
import { GET as getTagsRoute } from '../fairteiler/tags/route';
import { GET as getTutorialRoute } from '../fairteiler/tutorial/route';
import { GET as getFairteilersRoute } from '../fairteilers/route';
import { GET as getOriginsRoute } from '../origins/route';
import { GET as getUserDashboardRoute } from '../user/dashboard/route';
import { GET as getUserPreferencesRoute } from '../user/preferences/route';
import { GET as getUserProfileRoute } from '../user/profile/route';

vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  connection: vi.fn(),
}));
vi.mock('@server/_lib/sentry-capture', () => ({ captureUnexpected: vi.fn() }));
vi.mock('@server/fairteiler/queries', () => ({
  getActiveFairteiler: vi.fn(),
  getFairteilers: vi.fn(),
  getFairteilerDashboardData: vi.fn(),
  getTags: vi.fn(),
  getOrigins: vi.fn(),
  getOriginsByFairteiler: vi.fn(),
  getCategories: vi.fn(),
  getCategoriesByFairteiler: vi.fn(),
  getCompanies: vi.fn(),
  getCompaniesByFairteiler: vi.fn(),
}));
vi.mock('@server/qr-code/queries', () => ({ getQrCodes: vi.fn() }));
vi.mock('@server/tutorial/queries', () => ({
  getFairteilerTutorialWithSteps: vi.fn(),
}));
vi.mock('@server/user/queries', () => ({
  getUserProfile: vi.fn(),
  getUserDashboardData: vi.fn(),
  getUserPreferences: vi.fn(),
}));
vi.mock('@/lib/services/client-env', () => ({
  getClientEnvVariables: vi.fn(),
}));

type Route = (
  req: NextRequest,
  context: { params: Promise<Record<string, never>> },
) => Promise<Response>;

const routes: [string, Route, () => unknown][] = [
  [
    '/api/fairteiler',
    getActiveFairteilerRoute,
    () => fairteilerQueries.getActiveFairteiler,
  ],
  [
    '/api/fairteilers',
    getFairteilersRoute,
    () => fairteilerQueries.getFairteilers,
  ],
  [
    '/api/fairteiler/dashboard',
    getFairteilerDashboardRoute,
    () => fairteilerQueries.getFairteilerDashboardData,
  ],
  ['/api/fairteiler/tags', getTagsRoute, () => fairteilerQueries.getTags],
  ['/api/origins', getOriginsRoute, () => fairteilerQueries.getOrigins],
  [
    '/api/fairteiler/origins',
    getFairteilerOriginsRoute,
    () => fairteilerQueries.getOriginsByFairteiler,
  ],
  [
    '/api/categories',
    getCategoriesRoute,
    () => fairteilerQueries.getCategories,
  ],
  [
    '/api/fairteiler/categories',
    getFairteilerCategoriesRoute,
    () => fairteilerQueries.getCategoriesByFairteiler,
  ],
  ['/api/companies', getCompaniesRoute, () => fairteilerQueries.getCompanies],
  [
    '/api/fairteiler/companies',
    getFairteilerCompaniesRoute,
    () => fairteilerQueries.getCompaniesByFairteiler,
  ],
  ['/api/fairteiler/qr-codes', getQrCodesRoute, () => qrCodeQueries.getQrCodes],
  [
    '/api/fairteiler/tutorial',
    getTutorialRoute,
    () => tutorialQueries.getFairteilerTutorialWithSteps,
  ],
  ['/api/user/profile', getUserProfileRoute, () => userQueries.getUserProfile],
  [
    '/api/user/dashboard',
    getUserDashboardRoute,
    () => userQueries.getUserDashboardData,
  ],
  [
    '/api/user/preferences',
    getUserPreferencesRoute,
    () => userQueries.getUserPreferences,
  ],
  ['/api/client-env', getClientEnvRoute, () => clientEnv.getClientEnvVariables],
];

function call(path: string, route: Route) {
  return route(new NextRequest(`https://fairtrack.test${path}`), {
    params: Promise.resolve({}),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe.each(routes)('GET %s', (path, route, getQuery) => {
  const query = () => vi.mocked(getQuery() as () => Promise<unknown>);

  it('returns the query result', async () => {
    query().mockResolvedValue({ id: 'result' });

    const response = await call(path, route);

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      success: true,
      data: { id: 'result' },
    });
    expect(query()).toHaveBeenCalledOnce();
    expect(query()).toHaveBeenCalledWith();
  });

  it('responds 401 when the query requires a session', async () => {
    query().mockRejectedValue(new AuthError());

    const response = await call(path, route);

    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toMatchObject({
      success: false,
      error: { code: 'UNAUTHORIZED' },
    });
  });
});
