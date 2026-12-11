import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";
import { getMongoUri } from "@/lib/auth";

export async function GET() {
  let client: MongoClient | undefined;

  try {
    const uri = getMongoUri();
    client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });

    await client.connect();
    const db = client.db(process.env.MONGODB_DB);
    await db.command({ ping: 1 });
    const collections = await db.listCollections().toArray();

    return NextResponse.json({
      ok: true,
      database: db.databaseName,
      collections: collections.map((collection) => collection.name),
    });
  } catch (cause) {
    return NextResponse.json(
      {
        ok: false,
        error:
          cause instanceof Error ? cause.message : "MongoDB connection failed.",
      },
      { status: 500 }
    );
  } finally {
    if (client) {
      await client.close().catch(() => {});
    }
  }
}
