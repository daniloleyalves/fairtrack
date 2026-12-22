import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { checkinContribution, addVersionHistoryRecord } from '../dal';
import type { ContributionItem } from '@features/contribution/models/contribution';

const neonClient = vi.hoisted(() => {
  const query = vi.fn((sql: string, params: unknown[]) => ({ sql, params }));
  const client = Object.assign(vi.fn(), {
    query,
    transaction: vi.fn(),
  });
  return client;
});

vi.mock('@server/db/drizzle', async () => {
  const { drizzle } = await import('drizzle-orm/neon-http');
  const schema = await import('@server/db/schema');
  return { db: drizzle(neonClient as never, { schema }) };
});

const item = (n: number): ContributionItem =>
  ({
    id: `checkin-${n}`,
    foodId: `food-${n}`,
    title: `Food ${n}`,
    originId: 'origin',
    categoryId: 'category',
    companyId: null,
    company: null,
    allergens: null,
    comment: null,
    quantity: n,
  }) as unknown as ContributionItem;

type BuiltQuery = { sql: string; params: unknown[] };
const sentQueries = () =>
  neonClient.transaction.mock.calls[0][0] as BuiltQuery[];

describe('checkinContribution', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    neonClient.transaction.mockResolvedValue([
      { rows: [], fields: [] },
      { rows: [], fields: [] },
    ]);
  });

  it('writes all food and checkin rows in one transaction', async () => {
    await checkinContribution('fairteiler-1', 'user-1', [item(1), item(2)]);

    expect(neonClient.transaction).toHaveBeenCalledTimes(1);
    expect(neonClient).not.toHaveBeenCalled();

    const [foodInsert, checkinInsert] = sentQueries();
    expect(sentQueries()).toHaveLength(2);
    expect(foodInsert.sql).toMatch(/^insert into "food"/);
    expect(foodInsert.params).toEqual(
      expect.arrayContaining(['food-1', 'food-2']),
    );
    expect(checkinInsert.sql).toMatch(/^insert into "checkin"/);
    expect(checkinInsert.params).toEqual(
      expect.arrayContaining(['checkin-1', 'checkin-2', 'fairteiler-1']),
    );
  });

  it('saves nothing and rethrows when the transaction fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    neonClient.transaction.mockRejectedValue(new Error('boom'));

    await expect(
      checkinContribution('fairteiler-1', 'user-1', [item(1), item(2)]),
    ).rejects.toThrow();
    expect(neonClient.query).toHaveBeenCalledTimes(2);
    expect(neonClient).not.toHaveBeenCalled();
  });

  it('does not touch the database for an empty contribution', async () => {
    await expect(
      checkinContribution('fairteiler-1', 'user-1', []),
    ).resolves.toEqual([]);
    expect(neonClient.transaction).not.toHaveBeenCalled();
  });
});

describe('addVersionHistoryRecord', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    neonClient.transaction.mockResolvedValue([
      { rows: [], fields: [] },
      { rows: [], fields: [] },
    ]);
  });

  it('writes the history row and the checkin update in one transaction', async () => {
    await addVersionHistoryRecord('fairteiler-1', 'user-1', {
      checkinId: 'checkin-1',
      prevValue: '1',
      newValue: '2',
      field: 'quantity',
    });

    expect(neonClient.transaction).toHaveBeenCalledTimes(1);
    const [historyInsert, checkinUpdate] = sentQueries();
    expect(historyInsert.sql).toMatch(
      /^insert into "contribution_version_history"/,
    );
    expect(checkinUpdate.sql).toMatch(/^update "checkin"/);
  });
});
