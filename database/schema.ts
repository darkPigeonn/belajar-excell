import type { Db, IndexSpecification, CreateIndexesOptions } from 'mongodb';

export const COLLECTIONS = {
  categories: 'categories',
  articles: 'articles',
  xlTestProblems: 'xl_test_problems',
  challenges: 'challenges',
  challengeSubmissions: 'challenge_submissions',
  leaderboard: 'leaderboard',
  miniTasks: 'mini_tasks',
  patternPuzzles: 'pattern_puzzles',
  screencasts: 'screencasts',
  faqs: 'faqs',
  products: 'products',
  subscriptionPlans: 'subscription_plans',
  orders: 'orders',
  tickets: 'tickets',
  members: 'members',
  auditLogs: 'audit_logs',
  siteSettings: 'site_settings',
} as const;

export type CollectionName = (typeof COLLECTIONS)[keyof typeof COLLECTIONS];

export interface CollectionSpec {
  name: CollectionName;
  validator: Record<string, unknown>;
  indexes: { key: IndexSpecification; options?: CreateIndexesOptions }[];
}

export const COLLECTION_SPECS: CollectionSpec[] = [
  {
    name: COLLECTIONS.categories,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'slug', 'title', 'topicCount', 'accentColor', 'topics'],
        properties: {
          id: { bsonType: 'string' },
          slug: { bsonType: 'string' },
          title: { bsonType: 'string' },
          topicCount: { bsonType: 'int' },
          accentColor: { bsonType: 'string' },
          description: { bsonType: 'string' },
          topics: { bsonType: 'array' },
        },
      },
    },
    indexes: [{ key: { slug: 1 }, options: { unique: true } }],
  },
  {
    name: COLLECTIONS.articles,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['slug', 'title', 'categorySlug', 'summary', 'syntax'],
        properties: {
          slug: { bsonType: 'string' },
          title: { bsonType: 'string' },
          categoryTitle: { bsonType: 'string' },
          categorySlug: { bsonType: 'string' },
          author: { bsonType: 'string' },
          summary: { bsonType: 'string' },
          syntax: { bsonType: 'string' },
        },
      },
    },
    indexes: [
      { key: { slug: 1 }, options: { unique: true } },
      { key: { categorySlug: 1 } },
    ],
  },
  {
    name: COLLECTIONS.xlTestProblems,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['code', 'title', 'level', 'topic', 'targetCell', 'optimalFormulas'],
        properties: {
          code: { bsonType: 'string' },
          title: { bsonType: 'string' },
          level: { enum: ['Easy', 'Medium', 'Hard', 'Championship'] },
          topic: { bsonType: 'string' },
          targetCell: { bsonType: 'string' },
          optimalFormulas: { bsonType: 'array' },
        },
      },
    },
    indexes: [
      { key: { code: 1 }, options: { unique: true } },
      { key: { level: 1 } },
    ],
  },
  {
    name: COLLECTIONS.challenges,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'code', 'title', 'level', 'topSolution'],
        properties: {
          id: { bsonType: 'string' },
          code: { bsonType: 'string' },
          title: { bsonType: 'string' },
          level: { enum: ['Pemula', 'Menengah', 'Lanjutan'] },
          topSolution: { bsonType: 'string' },
        },
      },
    },
    indexes: [
      { key: { id: 1 }, options: { unique: true } },
      { key: { code: 1 }, options: { unique: true } },
    ],
  },
  {
    name: COLLECTIONS.challengeSubmissions,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'challengeId', 'challengeCode', 'solverName', 'formula', 'status'],
        properties: {
          id: { bsonType: 'string' },
          challengeId: { bsonType: 'string' },
          challengeCode: { bsonType: 'string' },
          solverName: { bsonType: 'string' },
          formula: { bsonType: 'string' },
          status: { enum: ['Pending', 'Disetujui', 'Ditolak'] },
        },
      },
    },
    indexes: [
      { key: { id: 1 }, options: { unique: true } },
      { key: { status: 1 } },
    ],
  },
  {
    name: COLLECTIONS.leaderboard,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['rank', 'name', 'points', 'challenges', 'badge'],
        properties: {
          rank: { bsonType: 'int' },
          name: { bsonType: 'string' },
          points: { bsonType: 'int' },
          challenges: { bsonType: 'int' },
          badge: { bsonType: 'string' },
        },
      },
    },
    indexes: [
      { key: { name: 1 }, options: { unique: true } },
      { key: { points: -1 } },
    ],
  },
  {
    name: COLLECTIONS.miniTasks,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'code', 'topic', 'title', 'options', 'correctIndex'],
        properties: {
          id: { bsonType: 'string' },
          code: { bsonType: 'string' },
          topic: { bsonType: 'string' },
          title: { bsonType: 'string' },
          options: { bsonType: 'array' },
          correctIndex: { bsonType: 'int' },
        },
      },
    },
    indexes: [
      { key: { id: 1 }, options: { unique: true } },
      { key: { code: 1 }, options: { unique: true } },
    ],
  },
  {
    name: COLLECTIONS.patternPuzzles,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'code', 'title', 'difficulty', 'gridSize', 'targetCells', 'secretKey'],
        properties: {
          id: { bsonType: 'string' },
          code: { bsonType: 'string' },
          title: { bsonType: 'string' },
          difficulty: { enum: ['Pemula', 'Menengah', 'Lanjutan'] },
          gridSize: { bsonType: 'int' },
          targetCells: { bsonType: 'array' },
          secretKey: { bsonType: 'string' },
        },
      },
    },
    indexes: [
      { key: { id: 1 }, options: { unique: true } },
      { key: { code: 1 }, options: { unique: true } },
    ],
  },
  {
    name: COLLECTIONS.screencasts,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'tag', 'title', 'duration', 'formulaPreview'],
        properties: {
          id: { bsonType: 'string' },
          tag: { bsonType: 'string' },
          title: { bsonType: 'string' },
          duration: { bsonType: 'string' },
          formulaPreview: { bsonType: 'string' },
        },
      },
    },
    indexes: [{ key: { id: 1 }, options: { unique: true } }],
  },
  {
    name: COLLECTIONS.faqs,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'category', 'question', 'answer'],
        properties: {
          id: { bsonType: 'string' },
          category: { bsonType: 'string' },
          question: { bsonType: 'string' },
          answer: { bsonType: 'string' },
        },
      },
    },
    indexes: [
      { key: { id: 1 }, options: { unique: true } },
      { key: { category: 1 } },
    ],
  },
  {
    name: COLLECTIONS.products,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'category', 'title', 'price', 'isFree'],
        properties: {
          id: { bsonType: 'string' },
          category: { enum: ['Jawaban XL-Test', 'Ebook', 'Akses PDF', 'Kursus'] },
          title: { bsonType: 'string' },
          price: { bsonType: 'string' },
          isFree: { bsonType: 'bool' },
        },
      },
    },
    indexes: [
      { key: { id: 1 }, options: { unique: true } },
      { key: { category: 1 } },
    ],
  },
  {
    name: COLLECTIONS.subscriptionPlans,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'name', 'billingCycle', 'price', 'active'],
        properties: {
          id: { bsonType: 'string' },
          name: { bsonType: 'string' },
          billingCycle: { enum: ['monthly', 'yearly', 'lifetime'] },
          price: { bsonType: 'int' },
          active: { bsonType: 'bool' },
        },
      },
    },
    indexes: [{ key: { id: 1 }, options: { unique: true } }],
  },
  {
    name: COLLECTIONS.orders,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'buyerName', 'buyerEmail', 'type', 'itemId', 'amount', 'status'],
        properties: {
          id: { bsonType: 'string' },
          buyerName: { bsonType: 'string' },
          buyerEmail: { bsonType: 'string' },
          type: { enum: ['one_time', 'subscription'] },
          itemId: { bsonType: 'string' },
          amount: { bsonType: 'int' },
          status: { enum: ['Lunas', 'Menunggu', 'Dibatalkan'] },
        },
      },
    },
    indexes: [
      { key: { id: 1 }, options: { unique: true } },
      { key: { status: 1 } },
      { key: { buyerEmail: 1 } },
    ],
  },
  {
    name: COLLECTIONS.tickets,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'source', 'name', 'email', 'topic', 'message', 'status'],
        properties: {
          id: { bsonType: 'string' },
          source: { enum: ['Bantuan', 'Contact'] },
          name: { bsonType: 'string' },
          email: { bsonType: 'string' },
          topic: { bsonType: 'string' },
          message: { bsonType: 'string' },
          status: { enum: ['Baru', 'Diproses', 'Selesai'] },
        },
      },
    },
    indexes: [
      { key: { id: 1 }, options: { unique: true } },
      { key: { status: 1 } },
    ],
  },
  {
    name: COLLECTIONS.members,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'name', 'email', 'tier', 'status'],
        properties: {
          id: { bsonType: 'string' },
          name: { bsonType: 'string' },
          email: { bsonType: 'string' },
          tier: { enum: ['Gratis', 'Pro Member', 'Admin'] },
          status: { enum: ['Aktif', 'Nonaktif'] },
        },
      },
    },
    indexes: [
      { key: { id: 1 }, options: { unique: true } },
      { key: { email: 1 }, options: { unique: true } },
    ],
  },
  {
    name: COLLECTIONS.auditLogs,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['id', 'action', 'module', 'detail', 'timestamp'],
        properties: {
          id: { bsonType: 'string' },
          action: { bsonType: 'string' },
          module: { bsonType: 'string' },
          detail: { bsonType: 'string' },
          timestamp: { bsonType: 'string' },
        },
      },
    },
    indexes: [{ key: { id: 1 }, options: { unique: true } }],
  },
  {
    name: COLLECTIONS.siteSettings,
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['key', 'siteName', 'heroTitleLine1', 'heroTitleLine2'],
        properties: {
          key: { bsonType: 'string' },
          siteName: { bsonType: 'string' },
          heroTitleLine1: { bsonType: 'string' },
          heroTitleLine2: { bsonType: 'string' },
        },
      },
    },
    indexes: [{ key: { key: 1 }, options: { unique: true } }],
  },
];

export async function ensureCollectionsAndIndexes(db: Db) {
  const existing = await db.listCollections({}, { nameOnly: true }).toArray();
  const existingNames = new Set(existing.map((c) => c.name));

  for (const spec of COLLECTION_SPECS) {
    if (!existingNames.has(spec.name)) {
      await db.createCollection(spec.name, {
        validator: spec.validator,
        validationLevel: 'moderate',
      });
    } else {
      await db
        .command({
          collMod: spec.name,
          validator: spec.validator,
          validationLevel: 'moderate',
        })
        .catch(() => {
          // ignore if collMod is not permitted on hosted tier
        });
    }

    const col = db.collection(spec.name);
    for (const idx of spec.indexes) {
      await col.createIndex(idx.key, idx.options);
    }
  }
}
