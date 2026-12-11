import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";

type AuthInstance = ReturnType<typeof createAuth>;

const globalForAuth = globalThis as unknown as {
  salonbookAuth?: AuthInstance;
  salonbookMongo?: MongoClient;
};

export function getMongoUri() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    return "mongodb://127.0.0.1:27017/salonbook";
  }

  if (uri.startsWith("mongodb+srv://")) {
    const afterScheme = uri.slice("mongodb+srv://".length);
    const hostAndPath = afterScheme.includes("@")
      ? afterScheme.split("@").pop()!
      : afterScheme;
    const host = hostAndPath.split(/[/?]/)[0];

    if (!host || !host.includes(".")) {
      throw new Error(
        "MONGODB_URI is incomplete. Copy the full MongoDB Atlas connection string: mongodb+srv://<user>:<password>@<cluster-host>/<database>?retryWrites=true&w=majority"
      );
    }

    if (/:\d+$/.test(host)) {
      throw new Error(
        "MONGODB_URI must not include a port number when using mongodb+srv://. Remove the :27017 suffix."
      );
    }
  }

  return uri;
}

function createAuth() {
  const mongoClient =
    globalForAuth.salonbookMongo ?? new MongoClient(getMongoUri());

  if (process.env.NODE_ENV !== "production") {
    globalForAuth.salonbookMongo = mongoClient;
  }

  const db = mongoClient.db(process.env.MONGODB_DB);

  const googleProvider =
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
      : undefined;

  return betterAuth({
    appName: "DreamSalon",
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    database: mongodbAdapter(db, {
      client: mongoClient,
      transaction: false,
    }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
    },
    ...(googleProvider ? { socialProviders: googleProvider } : {}),
    plugins: [nextCookies()],
  });
}

export function getAuth() {
  if (!globalForAuth.salonbookAuth) {
    globalForAuth.salonbookAuth = createAuth();
  }

  return globalForAuth.salonbookAuth;
}
