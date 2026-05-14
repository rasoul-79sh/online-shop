import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const prismaClientSingleton = () => {
  const datasourceUrl = process.env.DATABASE_URL;

  if (!datasourceUrl) {
    throw new Error(
      "DATABASE_URL is missing. Add it to my-modern-shop/.env (e.g. DATABASE_URL=\"file:../dev.db\").",
    );
  }

  const sqliteFile =
    datasourceUrl.startsWith("file:") ? datasourceUrl.slice("file:".length) : datasourceUrl;

  const adapter = new PrismaBetterSqlite3({ url: sqliteFile });
  return new PrismaClient({ adapter });
};

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

export const db = globalThis.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== "production") globalThis.prisma = db;