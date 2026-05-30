// =============================================================
// src/app/modules/health/health.controller.ts
// GET /api/v1/health — SRD Section 26.2
// Returns { db: "ok", redis: "ok", timestamp, version }
// =============================================================

import { Request, Response } from "express";
import { prisma } from "../../shared/prisma";
import { checkRedisHealth } from "../../shared/redis";
import catchAsync from "../../shared/catchAsync";

const VERSION = process.env.npm_package_version || "1.0.0";

export const healthCheck = catchAsync(async (req: Request, res: Response) => {
  let dbStatus: "ok" | "error" = "error";
  let redisStatus: "ok" | "error" = "error";
  let dbLatencyMs: number | undefined;
  let redisLatencyMs: number | undefined;

  // Check PostgreSQL
  try {
    const dbStart = Date.now();
    await prisma.$queryRaw`SELECT 1`;
    dbLatencyMs = Date.now() - dbStart;
    dbStatus = "ok";
  } catch (err) {
    console.error("[Health] DB check failed:", err);
  }

  // Check Redis
  try {
    const redisStart = Date.now();
    redisStatus = await checkRedisHealth();
    redisLatencyMs = Date.now() - redisStart;
  } catch (err) {
    console.error("[Health] Redis check failed:", err);
  }

  const healthy = dbStatus === "ok" && redisStatus === "ok";
  const httpStatus = healthy ? 200 : 503;

  res.status(httpStatus).json({
    db: dbStatus,
    redis: redisStatus,
    timestamp: new Date().toISOString(),
    version: VERSION,
    // Additional diagnostic info — useful for post-deploy smoke tests
    uptime: Math.floor(process.uptime()),
    environment: process.env.NODE_ENV || "development",
    latency: {
      db: dbLatencyMs !== undefined ? `${dbLatencyMs}ms` : null,
      redis: redisLatencyMs !== undefined ? `${redisLatencyMs}ms` : null,
    },
  });
});
