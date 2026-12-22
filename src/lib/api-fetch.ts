import type { ApiResponse } from '@server/api-helpers';
import * as Sentry from '@sentry/nextjs';
import type { z } from 'zod';

type QueryValue = string | number | boolean | Date | null | undefined;

const ERROR_NAMES: Record<number, string> = {
  401: 'AuthError',
  403: 'PermissionError',
  404: 'NotFoundError',
};

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
  ) {
    super(message);
    this.name = ERROR_NAMES[status] ?? 'ApiError';
  }
}

function toSearchParams(params: Record<string, QueryValue>) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value == null) continue;
    search.set(
      key,
      value instanceof Date ? value.toISOString() : String(value),
    );
  }
  return search.toString();
}

function parseBody(text: string): ApiResponse<unknown> | undefined {
  try {
    return JSON.parse(text) as ApiResponse<unknown>;
  } catch {
    return undefined;
  }
}

export async function apiGet<S extends z.ZodType>(
  path: string,
  schema: S,
  params: Record<string, QueryValue> = {},
): Promise<z.output<S>> {
  const search = toSearchParams(params);
  const response = await fetch(search ? `${path}?${search}` : path, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  const body = parseBody(await response.text());

  if (response.ok && body?.success) {
    const result = schema.safeParse(body.data);
    if (result.success) return result.data;
    Sentry.captureException(result.error, { tags: { api_path: path } });
    throw new ApiError(
      `Unexpected response from ${path}`,
      response.status,
      'INVALID_RESPONSE',
    );
  }

  const error = body && !body.success ? body.error : undefined;
  throw new ApiError(
    error?.message ?? `Request to ${path} failed (${response.status})`,
    response.status,
    error?.code,
  );
}
