import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "linknamu";

let clientPromise: Promise<MongoClient> | null = null;
const memory = new Map<string, number>();

function getClient() {
  if (!uri) return null;
  if (!clientPromise) clientPromise = new MongoClient(uri).connect();
  return clientPromise;
}

export async function recordClick(linkId: string) {
  const client = getClient();
  if (!client) {
    memory.set(linkId, (memory.get(linkId) ?? 0) + 1);
    return;
  }
  const db = (await client).db(dbName);
  await db
    .collection<{ _id: string; count: number }>("clicks")
    .updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });
}

export async function getClicks(): Promise<Record<string, number>> {
  const client = getClient();
  if (!client) return Object.fromEntries(memory);
  const db = (await client).db(dbName);
  const docs = await db.collection<{ _id: string; count: number }>("clicks").find().toArray();
  return Object.fromEntries(docs.map((d) => [d._id, d.count]));
}
