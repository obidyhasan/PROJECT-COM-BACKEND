// =============================================================
// src/app/shared/redis.ts — Redis Client & Connection Helpers
// SRD Section 3.3 (Backend Stack)
//
// Provides:
//   - redis            : singleton IORedis client
//   - connectRedis()   : connect + verify
//   - get / set / del / setWithTTL : typed helper functions
// =============================================================

import "dotenv/config";
import Redis from "ioredis";

// ---------------------------------------------------------------------------
// Singleton client
// ---------------------------------------------------------------------------

const globalForRedis = globalThis as unknown as { _redis?: Redis };

function createRedisClient(): Redis {
  const url = process.env.REDIS_URL;
  if (!url) {
    throw new Error("REDIS_URL is not set in environment variables.");
  }

  const client = new Redis(url, {
    // Reconnect strategy: exponential backoff capped at 30s
    retryStrategy(times: number) {
      const delay = Math.min(times * 200, 30_000);
      return delay;
    },
    // Connection settings
    connectTimeout: 10_000,
    commandTimeout: 5_000,
    maxRetriesPerRequest: 3,
    enableReadyCheck: true,
    lazyConnect: true,
  });

  client.on("connect", () => {
    if (process.env.NODE_ENV !== "test") {
      console.log("✅ Redis connected");
    }
  });

  client.on("ready", () => {
    if (process.env.NODE_ENV !== "test") {
      console.log("✅ Redis ready");
    }
  });

  client.on("error", (err: Error) => {
    console.error("❌ Redis error:", err.message);
  });

  client.on("close", () => {
    if (process.env.NODE_ENV !== "test") {
      console.warn("⚠️  Redis connection closed");
    }
  });

  client.on("reconnecting", () => {
    if (process.env.NODE_ENV !== "test") {
      console.log("🔄 Redis reconnecting...");
    }
  });

  return client;
}

/** Singleton Redis client. Reused across hot-reloads in dev. */
export const redis: Redis = globalForRedis._redis ?? (globalForRedis._redis = createRedisClient());

// ---------------------------------------------------------------------------
// Connection helper
// ---------------------------------------------------------------------------

/**
 * Connect to Redis and verify the connection with a PING.
 * Returns true on success, throws on failure.
 * Called at server startup.
 */
export async function connectRedis(): Promise<boolean> {
  await redis.connect().catch(() => {
    // Already connected — ioredis throws if connect() is called twice
  });
  const pong = await redis.ping();
  if (pong !== "PONG") {
    throw new Error(`Redis PING returned unexpected value: ${pong}`);
  }
  return true;
}

/**
 * Check if Redis is healthy. Returns "ok" or "error".
 * Used by the /health endpoint.
 */
export async function checkRedisHealth(): Promise<"ok" | "error"> {
  try {
    const pong = await redis.ping();
    return pong === "PONG" ? "ok" : "error";
  } catch {
    return "error";
  }
}

// ---------------------------------------------------------------------------
// Key-value helpers
// ---------------------------------------------------------------------------

/**
 * Get a string value by key. Returns null if not found.
 *
 * @example
 * const val = await redisGet("cart:guest:abc123");
 */
export async function redisGet(key: string): Promise<string | null> {
  return redis.get(key);
}

/**
 * Get and parse a JSON value by key. Returns null if not found.
 *
 * @example
 * const cart = await redisGetJson<CartData>("cart:guest:abc123");
 */
export async function redisGetJson<T>(key: string): Promise<T | null> {
  const raw = await redis.get(key);
  if (raw === null) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

/**
 * Set a string value. Persists indefinitely unless TTL is provided.
 *
 * @example
 * await redisSet("session:abc", userId);
 */
export async function redisSet(key: string, value: string): Promise<void> {
  await redis.set(key, value);
}

/**
 * Set a string value with a TTL in seconds.
 * Equivalent to Redis SET key value EX ttl.
 *
 * @example
 * await redisSetWithTTL("otp:+8801XXXXXXXXX", "123456", 300); // 5 min
 */
export async function redisSetWithTTL(
  key: string,
  value: string,
  ttlSeconds: number
): Promise<void> {
  await redis.set(key, value, "EX", ttlSeconds);
}

/**
 * Set a JSON-serializable value with a TTL in seconds.
 *
 * @example
 * await redisSetJsonWithTTL("cart:guest:abc", cartData, 604800); // 7 days
 */
export async function redisSetJsonWithTTL<T>(
  key: string,
  value: T,
  ttlSeconds: number
): Promise<void> {
  await redis.set(JSON.stringify(key), JSON.stringify(value), "EX", ttlSeconds);
}

/**
 * Delete one or more keys. Returns the number of keys removed.
 *
 * @example
 * await redisDel("cart:guest:abc123");
 * await redisDel("otp:+8801XXXXXXXXX", "otp:user@email.com");
 */
export async function redisDel(...keys: string[]): Promise<number> {
  if (keys.length === 0) return 0;
  return redis.del(...keys);
}

/**
 * Atomically increment an integer key and return the new value.
 * Creates the key with value 1 if it does not exist.
 * Used for OTP attempt counting (SRD Section 9.2).
 *
 * @example
 * const attempts = await redisIncr("otp:attempts:+8801XXXXXXXXX");
 */
export async function redisIncr(key: string): Promise<number> {
  return redis.incr(key);
}

/**
 * Set a TTL on an existing key. Returns 1 if set, 0 if key does not exist.
 *
 * @example
 * await redisExpire("otp:attempts:+8801XXXXXXXXX", 900); // 15 min lockout
 */
export async function redisExpire(key: string, ttlSeconds: number): Promise<number> {
  return redis.expire(key, ttlSeconds);
}

/**
 * Get the remaining TTL of a key in seconds.
 * Returns -1 if no TTL, -2 if key does not exist.
 */
export async function redisTtl(key: string): Promise<number> {
  return redis.ttl(key);
}

/**
 * Check if a key exists. Returns true if it does.
 */
export async function redisExists(key: string): Promise<boolean> {
  const result = await redis.exists(key);
  return result === 1;
}

// ---------------------------------------------------------------------------
// Graceful shutdown
// ---------------------------------------------------------------------------

process.on("beforeExit", async () => {
  await redis.quit();
});
