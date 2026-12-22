import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { NextRequest } from 'next/server';
import { getVisibleAnnouncements } from '@server/announcement/queries';
import { GET } from '../route';

vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  connection: vi.fn(),
}));
vi.mock('@server/db/schema', () => ({
  announcement: { audience: { enumValues: ['fairteiler', 'user'] } },
}));
vi.mock('@server/announcement/queries', () => ({
  getVisibleAnnouncements: vi.fn(),
}));

function get(search: string) {
  return GET(
    new NextRequest(`https://fairtrack.test/api/announcements${search}`),
    { params: Promise.resolve({}) },
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getVisibleAnnouncements).mockResolvedValue([]);
});

describe('GET /api/announcements', () => {
  it.each(['fairteiler', 'user'])(
    'loads announcements for the %s audience',
    async (audience) => {
      const response = await get(`?audience=${audience}`);

      expect(response.status).toBe(200);
      expect(getVisibleAnnouncements).toHaveBeenCalledWith(audience);
    },
  );

  it.each(['', '?audience=admin'])('rejects "%s" with 400', async (search) => {
    const response = await get(search);

    expect(response.status).toBe(400);
    expect(getVisibleAnnouncements).not.toHaveBeenCalled();
  });
});
