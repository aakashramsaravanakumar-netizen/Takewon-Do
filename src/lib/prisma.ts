import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

function resolveDatabaseUrl(): string | undefined {
  const envUrl = process.env.DATABASE_URL;
  const isServerless =
    process.env.VERCEL === "1" || Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME);

  if (isServerless && (!envUrl || envUrl.startsWith("file:"))) {
    const tmpDb = "/tmp/ntf-dev.db";
    if (!fs.existsSync(/*turbopackIgnore: true*/ tmpDb)) {
      const srcDb = path.join(process.cwd(), "prisma", "dev.db");
      if (fs.existsSync(/*turbopackIgnore: true*/ srcDb)) {
        fs.copyFileSync(/*turbopackIgnore: true*/ srcDb, tmpDb);
      }
    }
    return `file:${tmpDb}`;
  }

  if (!envUrl) {
    const localDb = path.join(process.cwd(), "prisma", "dev.db");
    return `file:${localDb}`;
  }

  return envUrl;
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const url = resolveDatabaseUrl();
  return new PrismaClient({
    ...(url ? { datasources: { db: { url } } } : {}),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
