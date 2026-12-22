import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { AuthError, createApiRoute } from '../api-helpers';
import { NotFoundError, PermissionError } from '../error-handling';
import { captureUnexpected } from '../_lib/sentry-capture';

vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  connection: vi.fn(),
}));
vi.mock('../_lib/sentry-capture', () => ({ captureUnexpected: vi.fn() }));

async function call(handler: () => Promise<unknown>) {
  const response = await createApiRoute(handler)(
    new NextRequest('https://fairtrack.test/api/example'),
    { params: Promise.resolve({}) },
  );
  return { status: response.status, body: await response.json() };
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('createApiRoute', () => {
  it('wraps the handler result', async () => {
    await expect(call(async () => ({ id: 1 }))).resolves.toEqual({
      status: 200,
      body: { success: true, data: { id: 1 } },
    });
  });

  it.each([
    ['AuthError', () => new AuthError(), 401, 'UNAUTHORIZED'],
    ['PermissionError', () => new PermissionError('view'), 403, 'FORBIDDEN'],
    ['NotFoundError', () => new NotFoundError('fairteiler'), 404, 'NOT_FOUND'],
    [
      'ZodError',
      () => z.object({ a: z.string() }).safeParse({}).error,
      400,
      'VALIDATION_ERROR',
    ],
  ])('maps %s without reporting it', async (_name, make, status, code) => {
    const result = await call(async () => {
      throw make();
    });

    expect(result.status).toBe(status);
    expect(result.body).toMatchObject({ success: false, error: { code } });
    expect(captureUnexpected).not.toHaveBeenCalled();
  });

  it('reports unexpected errors as 500', async () => {
    const result = await call(async () => {
      throw new Error('boom');
    });

    expect(result.status).toBe(500);
    expect(result.body.error.code).toBe('INTERNAL_SERVER_ERROR');
    expect(captureUnexpected).toHaveBeenCalledOnce();
  });
});
