import * as Sentry from '@sentry/nextjs';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import { z } from 'zod';
import { ApiError, apiGet } from '../api-fetch';

vi.mock('@sentry/nextjs', () => ({ captureException: vi.fn() }));

const exampleSchema = z.object({
  createdAt: z.coerce.date(),
  day: z.string(),
  title: z.string(),
});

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
  vi.clearAllMocks();
});

describe('apiGet', () => {
  it('returns the data parsed by the schema', async () => {
    mockFetch({
      success: true,
      data: {
        createdAt: '2026-11-11T21:18:55.123Z',
        day: '2026-11-11',
        title: 'Brot',
        unknownField: 'dropped',
      },
    });

    const data = await apiGet('/api/example', exampleSchema);

    expect(data.createdAt).toBeInstanceOf(Date);
    expect(data.createdAt.toISOString()).toBe('2026-11-11T21:18:55.123Z');
    expect(data.day).toBe('2026-11-11');
    expect(data.title).toBe('Brot');
    expect(data).not.toHaveProperty('unknownField');
  });

  it('throws and reports a response that does not match the schema', async () => {
    mockFetch({ success: true, data: { createdAt: 'never', title: 1 } });

    const error = await apiGet('/api/example', exampleSchema).catch(
      (e: unknown) => e,
    );

    expect(error).toMatchObject({
      name: 'ApiError',
      status: 200,
      code: 'INVALID_RESPONSE',
      message: 'Unexpected response from /api/example',
    });
    expect(Sentry.captureException).toHaveBeenCalledWith(
      expect.any(z.ZodError),
      { tags: { api_path: '/api/example' } },
    );
  });

  it('serializes params and skips empty values', async () => {
    const fetchMock = mockFetch({ success: true, data: null });

    await apiGet('/api/contributions', z.null(), {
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

      const error = await apiGet('/api/example', exampleSchema).catch(
        (e: unknown) => e,
      );

      expect(error).toBeInstanceOf(ApiError);
      expect(error).toMatchObject({ name, status, code, message: 'Nope' });
    },
  );

  it('throws on a non-JSON response such as a gateway timeout', async () => {
    mockFetch('<html>504</html>', 504);

    await expect(apiGet('/api/example', exampleSchema)).rejects.toMatchObject({
      name: 'ApiError',
      status: 504,
      message: 'Request to /api/example failed (504)',
    });
  });
});
