import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { NextRequest } from 'next/server';
import { getContributions } from '@server/contribution/queries';
import { GET } from '../route';

vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  connection: vi.fn(),
}));
vi.mock('@server/contribution/queries', () => ({ getContributions: vi.fn() }));

function get(search: string) {
  return GET(
    new NextRequest(`https://fairtrack.test/api/contributions${search}`),
    {
      params: Promise.resolve({}),
    },
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getContributions).mockResolvedValue({
    data: [],
    total: 0,
  } as never);
});

describe('GET /api/contributions', () => {
  it('passes limit, offset, date range and platformWide to the query', async () => {
    const response = await get(
      '?limit=100&offset=20&from=2026-01-01T00:00:00.000Z&to=2026-02-01T00:00:00.000Z&platformWide=true',
    );

    expect(response.status).toBe(200);
    expect(getContributions).toHaveBeenCalledWith({
      limit: 100,
      offset: 20,
      dateRange: {
        from: new Date('2026-01-01T00:00:00.000Z'),
        to: new Date('2026-02-01T00:00:00.000Z'),
      },
      platformWide: true,
    });
  });

  it('defaults to the active fairteiler without a date range', async () => {
    await get('');

    expect(getContributions).toHaveBeenCalledWith({
      limit: undefined,
      offset: undefined,
      dateRange: undefined,
      platformWide: false,
    });
  });

  it('rejects an invalid limit with 400', async () => {
    const response = await get('?limit=abc');

    expect(response.status).toBe(400);
    expect(getContributions).not.toHaveBeenCalled();
  });
});
