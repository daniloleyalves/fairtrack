import { describe, expect, it } from 'vite-plus/test';
import type { z } from 'zod';
import { visibleAnnouncementsSchema } from '../announcement/response-schemas';
import {
  contributionsSchema,
  versionHistorySchema,
} from '../contribution/response-schemas';
import {
  activeFairteilerSchema,
  companiesSchema,
  fairteilerDashboardSchema,
  fairteilersSchema,
  genericItemsSchema,
  tagsSchema,
} from '../fairteiler/response-schemas';
import { qrCodesSchema } from '../qr-code/response-schemas';
import { fairteilerTutorialSchema } from '../tutorial/response-schemas';
import {
  userDashboardSchema,
  userPreferencesSchema,
  userProfileSchema,
} from '../user/response-schemas';

const date = new Date('2026-11-11T21:18:55.123Z');
const overJson = (value: unknown) =>
  JSON.parse(JSON.stringify(value)) as unknown;

const contribution = {
  checkinId: 'c1',
  contributionDate: date,
  quantity: 2.5,
  shelfLife: null,
  foodTitle: 'Brot',
  foodCompany: null,
  foodCool: false,
  foodAllergens: null,
  foodComment: null,
  categoryName: 'Backwaren',
  categoryImage: null,
  originName: 'Bäckerei',
  companyName: null,
  contributorId: 'u1',
  contributorName: 'Demo',
  contributorEmail: 'demo@example.com',
  contributorImage: null,
  contributorIsAnonymous: false,
  contributorRole: 'member' as const,
  fairteilerId: 'f1',
  fairteilerName: 'Mitte',
};

const tag = {
  id: 't1',
  name: 'Kühlschrank',
  fairteilerId: 'f1',
  createdAt: date,
};
const fairteiler = {
  id: 'f1',
  name: 'Mitte',
  slug: 'mitte',
  thumbnail: null,
  address: 'Hauptstraße 1',
  website: null,
  geoLink: null,
  geoLat: '48.77',
  geoLng: '9.18',
  disabled: false,
  tags: [tag],
};
const profile = {
  id: 'u1',
  name: 'Demo User',
  firstName: 'Demo',
  lastName: 'User',
  email: 'demo@example.com',
  avatar: null,
  isFirstLogin: false,
  isAnonymous: false,
};
const dashboardBase = {
  keyFigures: [
    {
      value: 12,
      description: 'Gerettet',
      color: 'primary' as const,
      unit: 'kg',
    },
    { value: 3, description: 'Beiträge', color: 'default' as const },
  ],
  categoryDistribution: {
    name: 'Kategorien',
    data: [{ position: 1, value: 12, description: 'Backwaren' }],
  },
  originDistribution: { name: 'Herkunft', data: [] },
  recentContributions: [
    {
      id: 'c1',
      date,
      title: null,
      quantity: 2.5,
      category: { name: 'Backwaren', image: null },
    },
  ],
  calendarData: [{ value: '2026-11-11', quantity: 2.5 }],
};

describe('response schemas', () => {
  it.each<[string, z.ZodType, unknown]>([
    [
      'contributions with and without a contributor role',
      contributionsSchema,
      {
        data: [contribution, { ...contribution, contributorRole: undefined }],
        total: 2,
      },
    ],
    [
      'version history',
      versionHistorySchema,
      [
        {
          id: 'v1',
          checkinId: 'c1',
          fairteilerId: 'f1',
          userId: 'u1',
          authorName: 'Demo',
          authorEmail: 'demo@example.com',
          prevValue: '1',
          newValue: '2',
          field: 'quantity',
          changeDate: date,
        },
      ],
    ],
    ['fairteilers', fairteilersSchema, [fairteiler]],
    [
      'the active fairteiler',
      activeFairteilerSchema,
      {
        ...fairteiler,
        members: [
          { id: 'm1', user: profile, role: 'owner', fairteilerId: 'f1' },
        ],
      },
    ],
    ['no active fairteiler', activeFairteilerSchema, null],
    ['tags', tagsSchema, [tag]],
    [
      'catalog items',
      genericItemsSchema,
      [
        { id: 'o1', name: 'Bäckerei', status: 'active' },
        { id: 'o2', name: 'Markt' },
      ],
    ],
    [
      'companies',
      companiesSchema,
      [{ id: 'co1', name: 'Firma', originId: null }],
    ],
    [
      'the fairteiler dashboard',
      fairteilerDashboardSchema,
      {
        ...dashboardBase,
        leaderboardEntries: [
          {
            id: 'u1',
            name: 'Demo',
            email: null,
            image: null,
            totalQuantity: 12,
          },
        ],
      },
    ],
    [
      'the user dashboard',
      userDashboardSchema,
      {
        ...dashboardBase,
        milestoneData: {
          achieved: [
            { id: 'ms1', quantity: 10, isAchieved: true, achievedAt: date },
          ],
          nextMilestone: { id: 'ms2', quantity: 50, isAchieved: false },
        },
      },
    ],
    [
      'qr codes',
      qrCodesSchema,
      [
        {
          id: 'q1',
          token: 'tok',
          label: null,
          createdAt: date,
          guestAccessView: { id: 'g1', name: 'Gast' },
        },
      ],
    ],
    [
      'a tutorial',
      fairteilerTutorialSchema,
      {
        id: 'tu1',
        fairteilerId: 'f1',
        title: 'Willkommen',
        isActive: true,
        createdAt: date,
        updatedAt: date,
        steps: [
          {
            id: 's1',
            tutorialId: 'tu1',
            title: 'Schritt',
            content: '<p>Hallo</p>',
            media: null,
            sortIndex: 0,
            createdAt: date,
            updatedAt: date,
          },
        ],
      },
    ],
    ['no tutorial', fairteilerTutorialSchema, null],
    ['a user profile', userProfileSchema, profile],
    [
      'user preferences',
      userPreferencesSchema,
      {
        userId: 'u1',
        formTableView: 'wizard',
        enableStreaks: true,
        enableQuests: true,
        enableAIFeedback: false,
      },
    ],
    [
      'announcements',
      visibleAnnouncementsSchema,
      [
        {
          id: 'a1',
          title: 'Neu',
          message: 'Text',
          highlights: ['Eins'],
          linkUrl: null,
          linkLabel: null,
        },
      ],
    ],
  ])('round-trips %s through JSON', (_name, schema, value) => {
    expect(schema.parse(overJson(value))).toEqual(value);
  });

  it('turns serialized timestamps back into dates', () => {
    const parsed = contributionsSchema.parse(
      overJson({ data: [contribution], total: 1 }),
    );

    expect(parsed.data[0].contributionDate).toBeInstanceOf(Date);
    expect(parsed.data[0].contributionDate).toEqual(date);
  });

  it('defaults a missing avatar to null', () => {
    const { avatar, ...withoutAvatar } = profile;

    expect(avatar).toBeNull();
    expect(userProfileSchema.parse(withoutAvatar).avatar).toBeNull();
  });

  it('drops fields the schema does not know', () => {
    expect(
      genericItemsSchema.parse([{ id: 'o1', name: 'Markt', secret: 'x' }]),
    ).toEqual([{ id: 'o1', name: 'Markt' }]);
  });

  it.each<[string, z.ZodType, unknown]>([
    [
      'an unknown form view',
      userPreferencesSchema,
      {
        userId: 'u1',
        formTableView: 'table',
        enableStreaks: true,
        enableQuests: true,
        enableAIFeedback: true,
      },
    ],
    [
      'an invalid date',
      contributionsSchema,
      { data: [{ ...contribution, contributionDate: 'never' }], total: 1 },
    ],
    [
      'an unknown role',
      activeFairteilerSchema,
      {
        ...fairteiler,
        members: [
          { id: 'm1', user: profile, role: 'admin', fairteilerId: 'f1' },
        ],
      },
    ],
    ['a missing total', contributionsSchema, { data: [] }],
  ])('rejects %s', (_name, schema, value) => {
    expect(schema.safeParse(overJson(value)).success).toBe(false);
  });
});
