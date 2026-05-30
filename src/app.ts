// =============================================================
// src/app.ts — Express application bootstrap
// Part 2 additions:
//   - /api/v1/health route (SRD Section 26.2)
//   - dbErrorHandler middleware before globalErrorHandler
// =============================================================

import express, { Application, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import config from "./app/config";
import router from "./app/routers";
import { dbErrorHandler } from "./app/middlewares/dbErrorHandler";
import globalErrorHandler from "./app/middlewares/globalErrorHandler";
import notFound from "./app/middlewares/notFound";

const app: Application = express();

// Security headers
app.use(helmet());

// CORS — only allow own frontend
app.use(
  cors({
    origin: config.frontend_url,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  })
);

// Compression
app.use(compression());

// Request logging
if (config.node_env === "development") {
  app.use(morgan("dev"));
}

// Body parsers
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Routes
app.use("/api/v1", router);

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Server is running",
    environment: config.node_env,
    uptime: process.uptime().toFixed(2) + " seconds",
    timestamp: new Date().toISOString(),
  });
});

// Database error handler — catches Prisma errors before generic handler
app.use(dbErrorHandler);

// Global Error Handler
app.use(globalErrorHandler);

// Not Found
app.use(notFound);

export default app;
