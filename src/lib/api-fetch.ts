import type { ApiResponse } from '@server/api-helpers';

type QueryValue = string | number | boolean | Date | null | undefined;

export type ApiResult<F extends (...args: never[]) => unknown> = Awaited<
  ReturnType<F>
>;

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

const ISO_DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/;

function reviveDates(_key: string, value: unknown) {
  return typeof value === 'string' && ISO_DATE_TIME.test(value)
    ? new Date(value)
    : value;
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

function parseBody<T>(text: string): ApiResponse<T> | undefined {
  try {
    return JSON.parse(text, reviveDates) as ApiResponse<T>;
  } catch {
    return undefined;
  }
}

export async function apiGet<T>(
  path: string,
  params: Record<string, QueryValue> = {},
): Promise<T> {
  const search = toSearchParams(params);
  const response = await fetch(search ? `${path}?${search}` : path, {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
  });
  const body = parseBody<T>(await response.text());

  if (response.ok && body?.success) {
    return body.data;
  }

  const error = body && !body.success ? body.error : undefined;
  throw new ApiError(
    error?.message ?? `Request to ${path} failed (${response.status})`,
    response.status,
    error?.code,
  );
}
