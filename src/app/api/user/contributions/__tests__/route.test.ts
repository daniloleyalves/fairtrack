import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { NextRequest } from 'next/server';
import { getUserContributions } from '@server/user/queries';
import { GET } from '../route';

vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  connection: vi.fn(),
}));
vi.mock('@server/user/queries', () => ({ getUserContributions: vi.fn() }));

function get(search: string) {
  return GET(
    new NextRequest(`https://fairtrack.test/api/user/contributions${search}`),
    { params: Promise.resolve({}) },
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getUserContributions).mockResolvedValue({
    data: [],
    total: 0,
  } as never);
});

describe('GET /api/user/contributions', () => {
  it('passes limit, offset and date range to the query', async () => {
    const response = await get(
      '?limit=100&offset=5&from=2026-01-01T00:00:00.000Z&to=2026-02-01T00:00:00.000Z',
    );

    expect(response.status).toBe(200);
    expect(getUserContributions).toHaveBeenCalledWith({
      limit: 100,
      offset: 5,
      dateRange: {
        from: new Date('2026-01-01T00:00:00.000Z'),
        to: new Date('2026-02-01T00:00:00.000Z'),
      },
    });
  });

  it('ignores a date range with only one bound', async () => {
    await get('?from=2026-01-01T00:00:00.000Z');

    expect(getUserContributions).toHaveBeenCalledWith({
      limit: undefined,
      offset: undefined,
      dateRange: undefined,
    });
  });

  it.each(['?limit=0', '?offset=-1', '?from=not-a-date'])(
    'rejects %s with 400',
    async (search) => {
      const response = await get(search);

      expect(response.status).toBe(400);
      expect(getUserContributions).not.toHaveBeenCalled();
    },
  );
});
