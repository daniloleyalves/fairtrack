import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { NextRequest } from 'next/server';
import { getVersionHistoryByCheckinId } from '@server/contribution/queries';
import { NotFoundError } from '@server/error-handling';
import { GET } from '../route';

vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  connection: vi.fn(),
}));
vi.mock('@server/contribution/queries', () => ({
  getVersionHistoryByCheckinId: vi.fn(),
}));

function get(checkinId: string) {
  return GET(
    new NextRequest(
      `https://fairtrack.test/api/contributions/${checkinId}/version-history`,
    ),
    { params: Promise.resolve({ checkinId }) },
  );
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('GET /api/contributions/[checkinId]/version-history', () => {
  it('loads the history for the checkin in the path', async () => {
    vi.mocked(getVersionHistoryByCheckinId).mockResolvedValue([]);

    const response = await get('checkin-1');

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ success: true, data: [] });
    expect(getVersionHistoryByCheckinId).toHaveBeenCalledWith('checkin-1');
  });

  it('responds 404 when the checkin does not exist', async () => {
    vi.mocked(getVersionHistoryByCheckinId).mockRejectedValue(
      new NotFoundError('checkin'),
    );

    const response = await get('missing');

    expect(response.status).toBe(404);
  });
});
