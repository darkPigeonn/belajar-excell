import 'dotenv/config';
import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import { MongoClient, type Db } from 'mongodb';
import { COLLECTIONS, ensureCollectionsAndIndexes } from '../database/schema';
import { buildSeedDataset } from '../database/dataBuilder';
import type { CmsState, MemberUser } from '../src/store/cmsStore';
import type { ArticleContent } from '../src/data/articles';
import { DEFAULT_MEMBER_PASSWORD_HASH, MEMBER_AUTH_SALT } from '../src/utils/memberAuth';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME || 'belajar_excel';
const API_PORT = Number(process.env.API_PORT || 4000);

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

let db: Db | null = null;

function stripMongoId<T extends Record<string, unknown>>(doc: T): Omit<T, '_id'> {
  const { _id: _ignored, ...rest } = doc;
  return rest;
}

async function seedIfEmpty(database: Db) {
  const catCount = await database.collection(COLLECTIONS.categories).countDocuments();
  if (catCount > 0) return;

  const dataset = buildSeedDataset();
  const entries = Object.entries(dataset) as [keyof typeof dataset, Record<string, unknown>[]][];
  for (const [colName, docs] of entries) {
    if (docs.length > 0) {
      await database.collection(colName).insertMany(docs);
    }
  }
  console.log('[DB] Koleksi kosong terdeteksi — auto-seed awal berhasil dijalankan.');
}

async function readCmsStateFromDb(database: Db): Promise<CmsState> {
  const [
    categories,
    articles,
    xlTestProblems,
    challenges,
    challengeSubmissions,
    leaderboard,
    miniTasks,
    patternPuzzles,
    screencasts,
    faqs,
    products,
    subscriptionPlans,
    orders,
    tickets,
    members,
    auditLogs,
    settingsDoc,
  ] = await Promise.all([
    database.collection(COLLECTIONS.categories).find({}).toArray(),
    database.collection(COLLECTIONS.articles).find({}).toArray(),
    database.collection(COLLECTIONS.xlTestProblems).find({}).toArray(),
    database.collection(COLLECTIONS.challenges).find({}).toArray(),
    database.collection(COLLECTIONS.challengeSubmissions).find({}).toArray(),
    database.collection(COLLECTIONS.leaderboard).find({}).sort({ points: -1 }).toArray(),
    database.collection(COLLECTIONS.miniTasks).find({}).toArray(),
    database.collection(COLLECTIONS.patternPuzzles).find({}).toArray(),
    database.collection(COLLECTIONS.screencasts).find({}).toArray(),
    database.collection(COLLECTIONS.faqs).find({}).toArray(),
    database.collection(COLLECTIONS.products).find({}).toArray(),
    database.collection(COLLECTIONS.subscriptionPlans).find({}).toArray(),
    database.collection(COLLECTIONS.orders).find({}).toArray(),
    database.collection(COLLECTIONS.tickets).find({}).toArray(),
    database.collection(COLLECTIONS.members).find({}).toArray(),
    database.collection(COLLECTIONS.auditLogs).find({}).toArray(),
    database.collection(COLLECTIONS.siteSettings).findOne({ key: 'default' }),
  ]);

  const customArticles: Record<string, ArticleContent> = {};
  for (const raw of articles) {
    const clean = stripMongoId(raw) as unknown as ArticleContent;
    if (clean.slug) customArticles[clean.slug] = clean;
  }

  const def = buildSeedDataset();
  const settingsRaw = settingsDoc ? stripMongoId(settingsDoc) : def.site_settings[0];
  const { key: _k, ...settings } = settingsRaw as Record<string, unknown>;

  return {
    categories: categories.map(stripMongoId) as unknown as CmsState['categories'],
    customArticles,
    xlTestProblems: xlTestProblems.map(stripMongoId) as unknown as CmsState['xlTestProblems'],
    challenges: challenges.map(stripMongoId) as unknown as CmsState['challenges'],
    challengeSubmissions: challengeSubmissions.map(
      stripMongoId
    ) as unknown as CmsState['challengeSubmissions'],
    leaderboard: leaderboard.map(stripMongoId) as unknown as CmsState['leaderboard'],
    miniTasks: miniTasks.map(stripMongoId) as unknown as CmsState['miniTasks'],
    patternPuzzles: patternPuzzles.map(stripMongoId) as unknown as CmsState['patternPuzzles'],
    screencasts: screencasts.map(stripMongoId) as unknown as CmsState['screencasts'],
    faqs: faqs.map(stripMongoId) as unknown as CmsState['faqs'],
    products: products.map(stripMongoId) as unknown as CmsState['products'],
    subscriptionPlans: subscriptionPlans.map(
      stripMongoId
    ) as unknown as CmsState['subscriptionPlans'],
    orders: orders.map(stripMongoId) as unknown as CmsState['orders'],
    tickets: tickets.map(stripMongoId) as unknown as CmsState['tickets'],
    members: members.map(stripMongoId) as unknown as CmsState['members'],
    auditLogs: auditLogs.map(stripMongoId) as unknown as CmsState['auditLogs'],
    settings: settings as unknown as CmsState['settings'],
  };
}

async function replaceCollection(
  database: Db,
  collectionName: string,
  docs: Record<string, unknown>[]
) {
  const col = database.collection(collectionName);
  await col.deleteMany({});
  if (docs.length > 0) {
    await col.insertMany(docs.map((d) => stripMongoId(d)));
  }
}

async function writeCmsStateToDb(database: Db, state: CmsState) {
  await Promise.all([
    replaceCollection(database, COLLECTIONS.categories, state.categories as unknown as Record<string, unknown>[]),
    replaceCollection(
      database,
      COLLECTIONS.xlTestProblems,
      state.xlTestProblems as unknown as Record<string, unknown>[]
    ),
    replaceCollection(database, COLLECTIONS.challenges, state.challenges as unknown as Record<string, unknown>[]),
    replaceCollection(
      database,
      COLLECTIONS.challengeSubmissions,
      state.challengeSubmissions as unknown as Record<string, unknown>[]
    ),
    replaceCollection(database, COLLECTIONS.leaderboard, state.leaderboard as unknown as Record<string, unknown>[]),
    replaceCollection(database, COLLECTIONS.miniTasks, state.miniTasks as unknown as Record<string, unknown>[]),
    replaceCollection(
      database,
      COLLECTIONS.patternPuzzles,
      state.patternPuzzles as unknown as Record<string, unknown>[]
    ),
    replaceCollection(database, COLLECTIONS.screencasts, state.screencasts as unknown as Record<string, unknown>[]),
    replaceCollection(database, COLLECTIONS.faqs, state.faqs as unknown as Record<string, unknown>[]),
    replaceCollection(database, COLLECTIONS.products, state.products as unknown as Record<string, unknown>[]),
    replaceCollection(
      database,
      COLLECTIONS.subscriptionPlans,
      (state.subscriptionPlans ?? []) as unknown as Record<string, unknown>[]
    ),
    replaceCollection(
      database,
      COLLECTIONS.orders,
      (state.orders ?? []) as unknown as Record<string, unknown>[]
    ),
    replaceCollection(database, COLLECTIONS.tickets, state.tickets as unknown as Record<string, unknown>[]),
    replaceCollection(database, COLLECTIONS.members, state.members as unknown as Record<string, unknown>[]),
    replaceCollection(database, COLLECTIONS.auditLogs, state.auditLogs as unknown as Record<string, unknown>[]),
    database
      .collection(COLLECTIONS.siteSettings)
      .updateOne(
        { key: 'default' },
        { $set: { key: 'default', ...state.settings } },
        { upsert: true }
      ),
  ]);

  // Upsert custom/edited articles without wiping unchanged seeded articles
  const articleList = Object.values(state.customArticles || {});
  if (articleList.length > 0) {
    const col = database.collection(COLLECTIONS.articles);
    await col.bulkWrite(
      articleList.map((art) => ({
        replaceOne: {
          filter: { slug: art.slug },
          replacement: stripMongoId(art as unknown as Record<string, unknown>),
          upsert: true,
        },
      }))
    );
  }
}

app.get('/api/health', async (_req, res) => {
  if (!db) {
    return res.status(503).json({ ok: false, db: 'disconnected' });
  }
  try {
    await db.command({ ping: 1 });
    const counts: Record<string, number> = {};
    for (const colName of Object.values(COLLECTIONS)) {
      counts[colName] = await db.collection(colName).countDocuments();
    }
    return res.json({
      ok: true,
      database: MONGODB_DB_NAME,
      collections: counts,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Database health check failed',
    });
  }
});

app.get('/api/cms/state', async (_req, res) => {
  if (!db) return res.status(503).json({ error: 'Database belum terhubung.' });
  try {
    const state = await readCmsStateFromDb(db);
    return res.json(state);
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Gagal membaca state dari MongoDB.',
    });
  }
});

app.put('/api/cms/state', async (req, res) => {
  if (!db) return res.status(503).json({ error: 'Database belum terhubung.' });
  try {
    const incoming = req.body as CmsState;
    if (!incoming || !Array.isArray(incoming.categories)) {
      return res.status(400).json({ error: 'Payload state CMS tidak valid.' });
    }
    await writeCmsStateToDb(db, incoming);
    return res.json({ ok: true, syncedAt: new Date().toISOString() });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Gagal menyimpan state ke MongoDB.',
    });
  }
});

app.post('/api/cms/reset', async (_req, res) => {
  if (!db) return res.status(503).json({ error: 'Database belum terhubung.' });
  try {
    const dataset = buildSeedDataset();
    const entries = Object.entries(dataset) as [keyof typeof dataset, Record<string, unknown>[]][];
    for (const [colName, docs] of entries) {
      await replaceCollection(db, colName, docs);
    }
    const state = await readCmsStateFromDb(db);
    return res.json({ ok: true, state });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Gagal reset database.',
    });
  }
});

app.post('/api/auth/member/login', async (req, res) => {
  if (!db) return res.status(503).json({ ok: false, error: 'Database belum terhubung.' });
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '').trim();
    if (!email || !password) {
      return res.status(400).json({
        ok: false,
        code: 'INVALID_CREDENTIALS',
        error: 'Email dan kata sandi wajib diisi.',
      });
    }

    const member = (await db
      .collection(COLLECTIONS.members)
      .findOne({ email: { $regex: `^${email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' } })) as
      | (MemberUser & { _id?: unknown })
      | null;

    if (!member) {
      return res.status(401).json({
        ok: false,
        code: 'INVALID_CREDENTIALS',
        error: 'Email belum terdaftar sebagai member. Silakan daftar akun terlebih dahulu.',
      });
    }

    if (member.status !== 'Aktif') {
      return res.status(403).json({
        ok: false,
        code: 'ACCOUNT_INACTIVE',
        error: 'Akun member kamu sedang dinonaktifkan oleh Admin. Hubungi Pusat Bantuan.',
      });
    }

    const inputHash = crypto
      .createHash('sha256')
      .update(`${MEMBER_AUTH_SALT}:${password}`)
      .digest('hex');
    const expectedHash = member.passwordHash || DEFAULT_MEMBER_PASSWORD_HASH;

    if (inputHash !== expectedHash) {
      return res.status(401).json({
        ok: false,
        code: 'INVALID_CREDENTIALS',
        error: 'Kata sandi tidak sesuai.',
      });
    }

    const token = `pe_${crypto.randomBytes(24).toString('hex')}`;
    const now = new Date();
    return res.json({
      ok: true,
      session: {
        memberId: member.id,
        name: member.name,
        email: member.email,
        tier: member.tier,
        token,
        loggedInAt: now.toLocaleString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        expiresAt: Date.now() + 24 * 60 * 60 * 1000,
      },
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Gagal memverifikasi login member.',
    });
  }
});

app.post('/api/auth/member/register', async (req, res) => {
  if (!db) return res.status(503).json({ ok: false, error: 'Database belum terhubung.' });
  try {
    const name = String(req.body?.name ?? '').trim();
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '').trim();

    if (!name || !email) {
      return res.status(400).json({ ok: false, error: 'Nama lengkap dan email wajib diisi.' });
    }
    if (password.length < 6) {
      return res.status(400).json({
        ok: false,
        code: 'WEAK_PASSWORD',
        error: 'Kata sandi minimal 6 karakter.',
      });
    }

    const existing = await db.collection(COLLECTIONS.members).findOne({
      email: { $regex: `^${email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' },
    });
    if (existing) {
      return res.status(409).json({
        ok: false,
        code: 'EMAIL_EXISTS',
        error: 'Email ini sudah terdaftar. Silakan masuk menggunakan akun kamu.',
      });
    }

    const count = await db.collection(COLLECTIONS.members).countDocuments();
    const passwordHash = crypto
      .createHash('sha256')
      .update(`${MEMBER_AUTH_SALT}:${password}`)
      .digest('hex');

    const now = new Date();
    const newMember: MemberUser = {
      id: `USR-${String(count + 1).padStart(3, '0')}`,
      name,
      email,
      passwordHash,
      tier: 'Gratis',
      joinedAt: now.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      xlTestsDone: 0,
      status: 'Aktif',
    };

    await db.collection(COLLECTIONS.members).insertOne({ ...newMember });

    const token = `pe_${crypto.randomBytes(24).toString('hex')}`;
    return res.status(201).json({
      ok: true,
      member: newMember,
      session: {
        memberId: newMember.id,
        name: newMember.name,
        email: newMember.email,
        tier: newMember.tier,
        token,
        loggedInAt: now.toLocaleString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        expiresAt: Date.now() + 24 * 60 * 60 * 1000,
      },
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Gagal mendaftarkan member baru.',
    });
  }
});

app.get('/api/collections/:name', async (req, res) => {
  if (!db) return res.status(503).json({ error: 'Database belum terhubung.' });
  const allowed = new Set<string>(Object.values(COLLECTIONS));
  const { name } = req.params;
  if (!allowed.has(name)) {
    return res.status(404).json({ error: `Koleksi "${name}" tidak ditemukan.` });
  }
  const docs = await db.collection(name).find({}).toArray();
  return res.json({ collection: name, count: docs.length, data: docs.map(stripMongoId) });
});

async function start() {
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  db = client.db(MONGODB_DB_NAME);
  await ensureCollectionsAndIndexes(db);
  await seedIfEmpty(db);

  app.listen(API_PORT, () => {
    console.log(`[API] PerdalamExcel MongoDB API aktif di http://127.0.0.1:${API_PORT}`);
    console.log(`[DB]  Terhubung ke ${MONGODB_URI}/${MONGODB_DB_NAME}`);
  });
}

start().catch((err) => {
  console.error('[ERROR] Gagal menjalankan server MongoDB:', err instanceof Error ? err.message : err);
  process.exit(1);
});
