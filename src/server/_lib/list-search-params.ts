import 'server-only';
import { z } from 'zod';

const listSearchParamsSchema = z.object({
  from: z.coerce.date().optional(),
  to: z.coerce.date().optional(),
  limit: z.coerce.number().int().positive().optional(),
  offset: z.coerce.number().int().nonnegative().optional(),
});

export function parseListSearchParams(searchParams: URLSearchParams) {
  const { from, to, limit, offset } = listSearchParamsSchema.parse(
    Object.fromEntries(searchParams),
  );
  return {
    dateRange: from && to ? { from, to } : undefined,
    limit,
    offset,
  };
}
