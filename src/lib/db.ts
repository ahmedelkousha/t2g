import { MongoClient, type Collection, type Document } from "mongodb";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { seedInquiries, seedPosts, seedProjects, seedServices, seedSettings } from "./seed";
import type { CollectionName, DocMap } from "./types";

const uri = process.env.MONGODB_URI?.trim();
const dbName = process.env.MONGODB_DB?.trim() || "turn2grow";

export const usingMongo = Boolean(uri);

const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

async function client(): Promise<MongoClient> {
  if (!uri) throw new Error("MONGODB_URI is not configured");
  if (!globalForMongo.mongoClientPromise) {
    const mongo = new MongoClient(uri);
    globalForMongo.mongoClientPromise = mongo.connect();
  }
  return globalForMongo.mongoClientPromise;
}

async function collection<K extends CollectionName>(name: K): Promise<Collection<Document>> {
  const db = (await client()).db(dbName);
  return db.collection(name);
}

function normalize<T>(doc: Document | null): T | null {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { ...rest, _id: String(_id) } as T;
}

const seedByCollection = {
  projects: seedProjects,
  posts: seedPosts,
  services: seedServices,
  inquiries: seedInquiries,
  settings: [seedSettings],
} as const;

const dataDir = path.join(process.cwd(), ".data");

function filePath(name: CollectionName): string {
  return path.join(dataDir, `${name}.json`);
}

async function readJson<K extends CollectionName>(name: K): Promise<DocMap[K][]> {
  try {
    const raw = await readFile(filePath(name), "utf8");
    return JSON.parse(raw) as DocMap[K][];
  } catch {
    const initial = structuredClone(seedByCollection[name]) as unknown as DocMap[K][];
    await writeJson(name, initial);
    return initial;
  }
}

async function writeJson<K extends CollectionName>(name: K, docs: DocMap[K][]): Promise<void> {
  await mkdir(dataDir, { recursive: true });
  await writeFile(filePath(name), JSON.stringify(docs, null, 2), "utf8");
}

function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function sortDocs<K extends CollectionName>(name: K, docs: DocMap[K][]): DocMap[K][] {
  if (name === "projects" || name === "services") {
    return [...docs].sort((a, b) => {
      const ao = "order" in a ? Number(a.order) : 0;
      const bo = "order" in b ? Number(b.order) : 0;
      return ao - bo;
    });
  }
  return [...docs].sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime(),
  );
}

export async function list<K extends CollectionName>(name: K): Promise<DocMap[K][]> {
  const now = new Date().toISOString();
  if (usingMongo) {
    const col = await collection(name);
    const order: Record<string, 1 | -1> =
      name === "projects" || name === "services"
        ? { order: 1, createdAt: -1 }
        : { createdAt: -1 };
    const docs = await col.find({}).sort(order).toArray();
    return docs.map((doc) => normalize<DocMap[K]>(doc)) as DocMap[K][];
  }
  return sortDocs(name, await readJson(name)).map((doc) => ({
    ...doc,
    createdAt: doc.createdAt || now,
  }));
}

export async function findBySlug<K extends "projects" | "posts" | "services">(
  name: K,
  slug: string,
): Promise<DocMap[K] | null> {
  if (usingMongo) {
    const col = await collection(name);
    return normalize<DocMap[K]>(await col.findOne({ slug }));
  }
  const docs = await readJson(name);
  return (docs.find((doc) => doc.slug === slug) as DocMap[K]) || null;
}

export async function findById<K extends CollectionName>(name: K, id: string): Promise<DocMap[K] | null> {
  if (usingMongo) {
    const { ObjectId } = await import("mongodb");
    const col = await collection(name);
    const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { _id: id as never };
    return normalize<DocMap[K]>(await col.findOne(filter));
  }
  const docs = await readJson(name);
  return (docs.find((doc) => doc._id === id) as DocMap[K]) || null;
}

export async function findOne<K extends CollectionName>(
  name: K,
  filter: Partial<DocMap[K]> = {},
): Promise<DocMap[K] | null> {
  if (usingMongo) {
    const col = await collection(name);
    return normalize<DocMap[K]>(await col.findOne(filter as Document));
  }
  const docs = await readJson(name);
  const match = docs.find((doc) =>
    Object.entries(filter).every(([key, value]) => (doc as unknown as Record<string, unknown>)[key] === value),
  );
  return (match as DocMap[K]) || null;
}

export async function create<K extends CollectionName>(
  name: K,
  data: Partial<DocMap[K]>,
): Promise<DocMap[K]> {
  const now = new Date().toISOString();
  const payload = {
    ...data,
    createdAt: now,
    updatedAt: now,
  };
  if (usingMongo) {
    const col = await collection(name);
    const result = await col.insertOne(payload as Document);
    return normalize<DocMap[K]>({ ...payload, _id: result.insertedId }) as DocMap[K];
  }
  const docs = await readJson(name);
  const doc = { ...payload, _id: newId() } as DocMap[K];
  await writeJson(name, [...docs, doc]);
  return doc;
}

export async function update<K extends CollectionName>(
  name: K,
  id: string,
  data: Partial<DocMap[K]>,
): Promise<DocMap[K] | null> {
  const payload = { ...data, updatedAt: new Date().toISOString() };
  if (usingMongo) {
    const { ObjectId } = await import("mongodb");
    const col = await collection(name);
    const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { _id: id as never };
    const result = await col.findOneAndUpdate(filter, { $set: payload as Document }, { returnDocument: "after" });
    return normalize<DocMap[K]>(result);
  }
  const docs = await readJson(name);
  const index = docs.findIndex((doc) => doc._id === id);
  if (index === -1) return null;
  const next = { ...docs[index], ...payload } as DocMap[K];
  const copy = [...docs];
  copy[index] = next;
  await writeJson(name, copy);
  return next;
}

export async function remove<K extends CollectionName>(name: K, id: string): Promise<boolean> {
  if (usingMongo) {
    const { ObjectId } = await import("mongodb");
    const col = await collection(name);
    const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { _id: id as never };
    const result = await col.deleteOne(filter);
    return result.deletedCount > 0;
  }
  const docs = await readJson(name);
  const next = docs.filter((doc) => doc._id !== id);
  if (next.length === docs.length) return false;
  await writeJson(name, next);
  return true;
}
