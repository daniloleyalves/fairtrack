import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import { ApiError, apiGet } from '../api-fetch';

function mockFetch(body: unknown, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue(
    new Response(typeof body === 'string' ? body : JSON.stringify(body), {
      status,
    }),
  );
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('apiGet', () => {
  it('returns data and revives ISO timestamps as dates', async () => {
    mockFetch({
      success: true,
      data: {
        createdAt: '2026-11-11T21:18:55.123Z',
        day: '2026-11-11',
        title: 'Brot',
      },
    });

    const data = await apiGet<{ createdAt: Date; day: string; title: string }>(
      '/api/example',
    );

    expect(data.createdAt).toBeInstanceOf(Date);
    expect(data.createdAt.toISOString()).toBe('2026-11-11T21:18:55.123Z');
    expect(data.day).toBe('2026-11-11');
    expect(data.title).toBe('Brot');
  });

  it('serializes params and skips empty values', async () => {
    const fetchMock = mockFetch({ success: true, data: null });

    await apiGet('/api/contributions', {
      limit: 100,
      platformWide: true,
      from: new Date('2026-01-01T00:00:00.000Z'),
      offset: undefined,
      to: null,
    });

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/contributions?limit=100&platformWide=true&from=2026-01-01T00%3A00%3A00.000Z',
      expect.objectContaining({ cache: 'no-store' }),
    );
  });

  it.each([
    [401, 'UNAUTHORIZED', 'AuthError'],
    [403, 'FORBIDDEN', 'PermissionError'],
    [404, 'NOT_FOUND', 'NotFoundError'],
    [500, 'INTERNAL_SERVER_ERROR', 'ApiError'],
  ])(
    'throws an ApiError named after the server error for %i',
    async (status, code, name) => {
      mockFetch({ success: false, error: { message: 'Nope', code } }, status);

      const error = await apiGet('/api/example').catch((e: unknown) => e);

      expect(error).toBeInstanceOf(ApiError);
      expect(error).toMatchObject({ name, status, code, message: 'Nope' });
    },
  );

  it('throws on a non-JSON response such as a gateway timeout', async () => {
    mockFetch('<html>504</html>', 504);

    await expect(apiGet('/api/example')).rejects.toMatchObject({
      name: 'ApiError',
      status: 504,
      message: 'Request to /api/example failed (504)',
    });
  });
});
