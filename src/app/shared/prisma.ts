// import "dotenv/config";
// import { PrismaPg } from "@prisma/adapter-pg";
// import { PrismaClient } from "@prisma/client";

// const connectionString = `${process.env.DATABASE_URL}`;

// const adapter = new PrismaPg({ connectionString });
// const prisma = new PrismaClient({ adapter });

// export { prisma };
// =============================================================
// src/app/shared/prisma.ts — Prisma Client Singleton
// SRD Section 3.3 (Backend Stack), Section 20.4 (DB Performance Rules)
//
// Three separate PrismaClient instances with distinct connection pool sizes:
//   - storefrontPrisma : pool max 20  (customer-facing, read-heavy)
//   - adminPrisma      : pool max 5   (admin panel, isolated per SRD 17.1)
//   - workerPrisma     : pool max 10  (background jobs, BullMQ workers)
//
// The default export `prisma` is the storefront client — use it everywhere
// except admin routes and worker processes.
// =============================================================

import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Append pool size to a postgres:// or postgresql:// connection string.
 * The `connection_limit` parameter controls PgBouncer / Prisma pool max.
 * SRD Section 20.4: storefront=20, admin=5, worker=10
 */
function withPoolSize(url: string, size: number): string {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set("connection_limit", String(size));
    // Ensure a sensible connect_timeout for each role
    if (!parsed.searchParams.has("connect_timeout")) {
      parsed.searchParams.set("connect_timeout", "10");
    }
    return parsed.toString();
  } catch {
    // URL parsing failed — return the original string unchanged
    return url;
  }
}

function buildAdapter(poolSize: number): PrismaPg {
  const base = process.env.DATABASE_URL;
  if (!base) {
    throw new Error("DATABASE_URL is not set in environment variables.");
  }
  return new PrismaPg({ connectionString: withPoolSize(base, poolSize) });
}

// ---------------------------------------------------------------------------
// Singleton factory — prevents duplicate clients in dev hot-reload
// ---------------------------------------------------------------------------

type ClientKey = "storefront" | "admin" | "worker";

const globalForPrisma = globalThis as unknown as {
  _prismaClients?: Partial<Record<ClientKey, PrismaClient>>;
};

if (!globalForPrisma._prismaClients) {
  globalForPrisma._prismaClients = {};
}

function getPrismaClient(key: ClientKey, poolSize: number): PrismaClient {
  if (!globalForPrisma._prismaClients![key]) {
    globalForPrisma._prismaClients![key] = new PrismaClient({
      adapter: buildAdapter(poolSize),
      log: process.env.NODE_ENV === "development" ? ["query", "warn", "error"] : ["warn", "error"],
    });
  }
  return globalForPrisma._prismaClients![key]!;
}

// ---------------------------------------------------------------------------
// Public exports — SRD Section 20.4 pool sizes
// ---------------------------------------------------------------------------

/** Storefront Prisma client — connection pool max 20. Default for all app code. */
export const storefrontPrisma = getPrismaClient("storefront", 20);

/** Admin Prisma client — connection pool max 5. Use only in /admin/* routes. */
export const adminPrisma = getPrismaClient("admin", 5);

/** Worker Prisma client — connection pool max 10. Use only in BullMQ workers. */
export const workerPrisma = getPrismaClient("worker", 10);

/**
 * Default export — storefront client.
 * Preserves backwards compatibility with all existing imports:
 *   import { prisma } from "@/app/shared/prisma";
 */
export const prisma = storefrontPrisma;

// ---------------------------------------------------------------------------
// Graceful shutdown — close all pools on process exit
// ---------------------------------------------------------------------------

async function disconnectAll(): Promise<void> {
  await Promise.allSettled([
    storefrontPrisma.$disconnect(),
    adminPrisma.$disconnect(),
    workerPrisma.$disconnect(),
  ]);
}

process.on("beforeExit", disconnectAll);
