import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoClient } from 'mongodb';
import { buildSeedDataset } from './dataBuilder';
import { COLLECTION_SPECS, ensureCollectionsAndIndexes } from './schema';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SEED_DIR = path.join(__dirname, 'seed');

export async function writeJsonSeedFiles() {
  const dataset = buildSeedDataset();
  await fs.mkdir(SEED_DIR, { recursive: true });

  const entries = Object.entries(dataset) as [keyof typeof dataset, unknown[]][];
  let totalDocs = 0;

  for (const [name, docs] of entries) {
    const outPath = path.join(SEED_DIR, `${name}.json`);
    await fs.writeFile(outPath, JSON.stringify(docs, null, 2) + '\n', 'utf-8');
    totalDocs += docs.length;
  }

  // Write schema manifest for MongoDB Compass / documentation reference
  const schemaPath = path.join(SEED_DIR, '_schema.json');
  await fs.writeFile(schemaPath, JSON.stringify(COLLECTION_SPECS, null, 2) + '\n', 'utf-8');

  return { collections: entries.length, totalDocs, seedDir: SEED_DIR };
}

export async function seedMongoDatabase(uri: string, dbName: string) {
  const dataset = buildSeedDataset();
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    const db = client.db(dbName);
    await ensureCollectionsAndIndexes(db);

    const summary: Record<string, number> = {};
    const entries = Object.entries(dataset) as [keyof typeof dataset, Record<string, unknown>[]][];

    for (const [collectionName, docs] of entries) {
      const col = db.collection(collectionName);
      await col.deleteMany({});
      if (docs.length > 0) {
        await col.insertMany(docs);
      }
      summary[collectionName] = docs.length;
    }

    return summary;
  } finally {
    await client.close();
  }
}

async function main() {
  const jsonOnly = process.argv.includes('--json-only');
  const jsonResult = await writeJsonSeedFiles();
  console.log(
    `[OK] Generated ${jsonResult.collections} JSON collection files (${jsonResult.totalDocs} dokumen) di ${jsonResult.seedDir}`
  );

  if (jsonOnly) return;

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
  const dbName = process.env.MONGODB_DB_NAME || 'belajar_excel';

  console.log(`[DB] Menghubungkan ke ${uri}/${dbName} ...`);
  const summary = await seedMongoDatabase(uri, dbName);
  const total = Object.values(summary).reduce((a, b) => a + b, 0);
  console.log(`[OK] Seed MongoDB selesai! Database "${dbName}" berisi ${total} dokumen:`);
  for (const [col, count] of Object.entries(summary)) {
    console.log(`  - ${col}: ${count}`);
  }
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectRun) {
  main().catch((err) => {
    console.error('[ERROR] Gagal menjalankan seed MongoDB:', err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
