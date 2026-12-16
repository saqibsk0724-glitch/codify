import { env } from "@/env";
import { PrismaClient } from "../../generated/prisma";

const createPrismaClient = () => {
  const url = new URL(env.DATABASE_URL);
  if (!url.searchParams.has("connect_timeout")) {
    url.searchParams.set("connect_timeout", "15");
  }

  return new PrismaClient({
    datasourceUrl: url.toString(),
    log:
      env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });
};

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (env.NODE_ENV !== "production") globalForPrisma.prisma = db;
