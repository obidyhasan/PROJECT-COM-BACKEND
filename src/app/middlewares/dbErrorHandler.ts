// =============================================================
// src/app/middlewares/dbErrorHandler.ts
// Database Error Handler Middleware
// SRD Section 3.3 — follows template's globalErrorHandler pattern
//
// Handles all Prisma error types and maps them to clean HTTP responses.
// Mount BEFORE globalErrorHandler in app.ts to intercept DB errors first.
// =============================================================

import { Prisma } from "@prisma/client";
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import config from "../config";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ErrorResponse {
  success: false;
  message: string;
  error: unknown;
  code?: string;
  stack?: string;
}

// ---------------------------------------------------------------------------
// Prisma error code → HTTP status + user message
// ---------------------------------------------------------------------------

interface PrismaErrorMapping {
  status: number;
  message: string;
}

const PRISMA_ERROR_MAP: Record<string, PrismaErrorMapping> = {
  // Connection and auth
  P1000: {
    status: httpStatus.BAD_GATEWAY,
    message: "Database authentication failed. Please contact support.",
  },
  P1001: {
    status: httpStatus.BAD_GATEWAY,
    message: "Cannot reach the database server. Please try again shortly.",
  },
  P1002: {
    status: httpStatus.REQUEST_TIMEOUT,
    message: "Database request timed out. Please try again.",
  },
  P1003: {
    status: httpStatus.NOT_FOUND,
    message: "Database or schema not found.",
  },
  P1008: {
    status: httpStatus.REQUEST_TIMEOUT,
    message: "Database operation timed out.",
  },
  P1009: {
    status: httpStatus.CONFLICT,
    message: "Database already exists.",
  },
  P1010: {
    status: httpStatus.FORBIDDEN,
    message: "Database access denied for this user.",
  },
  P1011: {
    status: httpStatus.BAD_GATEWAY,
    message: "TLS connection error with the database.",
  },
  P1012: {
    status: httpStatus.INTERNAL_SERVER_ERROR,
    message: "Database schema validation failed.",
  },
  P1013: {
    status: httpStatus.INTERNAL_SERVER_ERROR,
    message: "Invalid database connection string.",
  },
  P1014: {
    status: httpStatus.NOT_FOUND,
    message: "Database schema object not found.",
  },
  P1015: {
    status: httpStatus.INTERNAL_SERVER_ERROR,
    message: "Database version not supported by Prisma.",
  },
  P1016: {
    status: httpStatus.BAD_REQUEST,
    message: "Incorrect number of parameters in raw query.",
  },
  P1017: {
    status: httpStatus.BAD_GATEWAY,
    message: "Database server has closed the connection.",
  },

  // Query engine
  P2000: {
    status: httpStatus.BAD_REQUEST,
    message: "The value provided is too long for this field.",
  },
  P2001: {
    status: httpStatus.NOT_FOUND,
    message: "The record you are looking for does not exist.",
  },
  P2002: {
    status: httpStatus.CONFLICT,
    message: "A record with this value already exists. Please use a unique value.",
  },
  P2003: {
    status: httpStatus.BAD_REQUEST,
    message: "This operation would violate a relationship constraint.",
  },
  P2004: {
    status: httpStatus.BAD_REQUEST,
    message: "A database constraint was violated.",
  },
  P2005: {
    status: httpStatus.BAD_REQUEST,
    message: "An invalid value is stored in the database for this field.",
  },
  P2006: {
    status: httpStatus.BAD_REQUEST,
    message: "The provided value type is not valid for this field.",
  },
  P2007: {
    status: httpStatus.BAD_REQUEST,
    message: "Data validation error — please check the values you submitted.",
  },
  P2008: {
    status: httpStatus.BAD_REQUEST,
    message: "Query could not be parsed. Please contact support.",
  },
  P2009: {
    status: httpStatus.BAD_REQUEST,
    message: "Query validation failed. Please check your request.",
  },
  P2010: {
    status: httpStatus.BAD_REQUEST,
    message: "Raw database query failed. Check the query syntax.",
  },
  P2011: {
    status: httpStatus.BAD_REQUEST,
    message: "A required field is missing. Please provide all required values.",
  },
  P2012: {
    status: httpStatus.BAD_REQUEST,
    message: "A required field value is missing.",
  },
  P2013: {
    status: httpStatus.BAD_REQUEST,
    message: "A required argument is missing.",
  },
  P2014: {
    status: httpStatus.BAD_REQUEST,
    message: "This change would break a required relationship between records.",
  },
  P2015: {
    status: httpStatus.NOT_FOUND,
    message: "A related record could not be found.",
  },
  P2016: {
    status: httpStatus.BAD_REQUEST,
    message: "Query interpretation error. Please contact support.",
  },
  P2017: {
    status: httpStatus.BAD_REQUEST,
    message: "Record relationship is inconsistent.",
  },
  P2018: {
    status: httpStatus.NOT_FOUND,
    message: "Required connected records were not found.",
  },
  P2019: {
    status: httpStatus.BAD_REQUEST,
    message: "Input error — invalid data was submitted.",
  },
  P2020: {
    status: httpStatus.BAD_REQUEST,
    message: "The value provided is out of range for this field type.",
  },
  P2021: {
    status: httpStatus.NOT_FOUND,
    message: "The requested table does not exist in the database.",
  },
  P2022: {
    status: httpStatus.NOT_FOUND,
    message: "The requested column does not exist.",
  },
  P2023: {
    status: httpStatus.INTERNAL_SERVER_ERROR,
    message: "Inconsistent column data detected. Please contact support.",
  },
  P2024: {
    status: httpStatus.REQUEST_TIMEOUT,
    message:
      "A new connection could not be acquired within the connection timeout. " +
      "The server may be under high load — please try again.",
  },
  P2025: {
    status: httpStatus.NOT_FOUND,
    message: "The record you are trying to update or delete does not exist.",
  },
  P2026: {
    status: httpStatus.BAD_REQUEST,
    message: "The database does not support this query feature.",
  },
  P2027: {
    status: httpStatus.INTERNAL_SERVER_ERROR,
    message: "Multiple database errors occurred during query execution.",
  },
  P2028: {
    status: httpStatus.INTERNAL_SERVER_ERROR,
    message: "Transaction API error.",
  },
  P2030: {
    status: httpStatus.INTERNAL_SERVER_ERROR,
    message: "Database file not found.",
  },
  P2033: {
    status: httpStatus.BAD_REQUEST,
    message: "The number provided is out of range for this field.",
  },
  P2034: {
    status: httpStatus.CONFLICT,
    message:
      "Transaction failed due to a write conflict or deadlock. Please retry.",
  },

  // Migration engine
  P3000: {
    status: httpStatus.INTERNAL_SERVER_ERROR,
    message: "Database migration failed.",
  },
  P3001: {
    status: httpStatus.INTERNAL_SERVER_ERROR,
    message: "Migration is destructive and requires explicit confirmation.",
  },
  P3002: {
    status: httpStatus.INTERNAL_SERVER_ERROR,
    message: "Migration rolled back due to an error.",
  },
};

// ---------------------------------------------------------------------------
// Extract a human-readable field name from Prisma error metadata
// ---------------------------------------------------------------------------

function extractFieldFromMeta(meta: Record<string, unknown> | undefined): string | null {
  if (!meta) return null;
  if (typeof meta["target"] === "string") return meta["target"];
  if (Array.isArray(meta["target"])) return (meta["target"] as string[]).join(", ");
  if (typeof meta["field_name"] === "string") return meta["field_name"];
  if (typeof meta["column"] === "string") return meta["column"];
  return null;
}

function buildUniqueMessage(err: Prisma.PrismaClientKnownRequestError): string {
  const field = extractFieldFromMeta(err.meta as Record<string, unknown> | undefined);
  if (field) {
    return `A record with this ${field} already exists. Please use a different value.`;
  }
  return "A record with this value already exists.";
}

function buildNotFoundMessage(err: Prisma.PrismaClientKnownRequestError): string {
  const model = (err.meta as Record<string, unknown> | undefined)?.["modelName"];
  if (model) {
    return `${String(model)} not found.`;
  }
  return "The requested record does not exist.";
}

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------

export const dbErrorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Only handle Prisma errors — pass everything else to next handler
  if (
    !(err instanceof Prisma.PrismaClientKnownRequestError) &&
    !(err instanceof Prisma.PrismaClientUnknownRequestError) &&
    !(err instanceof Prisma.PrismaClientValidationError) &&
    !(err instanceof Prisma.PrismaClientInitializationError) &&
    !(err instanceof Prisma.PrismaClientRustPanicError)
  ) {
    return next(err);
  }

  let statusCode: number = httpStatus.INTERNAL_SERVER_ERROR;
  let message = "A database error occurred. Please try again.";
  let errorDetail: unknown = null;
  let code: string | undefined;

  // -----------------------------------------------------------------------
  // Known request errors (P2xxx, P1xxx etc.)
  // -----------------------------------------------------------------------
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    code = err.code;
    const mapping = PRISMA_ERROR_MAP[err.code];

    if (mapping) {
      statusCode = mapping.status;
      message = mapping.message;
    } else {
      message = `Database error (code: ${err.code}). Please contact support.`;
    }

    // Override messages for key codes with better contextual information
    if (err.code === "P2002") {
      message = buildUniqueMessage(err);
    } else if (err.code === "P2025") {
      message = buildNotFoundMessage(err);
    }

    errorDetail =
      config.node_env === "development" ? err.meta ?? err.message : null;
  }

  // -----------------------------------------------------------------------
  // Validation errors (schema/type mismatch)
  // -----------------------------------------------------------------------
  else if (err instanceof Prisma.PrismaClientValidationError) {
    statusCode = httpStatus.BAD_REQUEST;
    message = "Invalid data submitted — please check your request and try again.";
    errorDetail =
      config.node_env === "development" ? err.message : null;
  }

  // -----------------------------------------------------------------------
  // Unknown request errors
  // -----------------------------------------------------------------------
  else if (err instanceof Prisma.PrismaClientUnknownRequestError) {
    statusCode = httpStatus.INTERNAL_SERVER_ERROR;
    message = "An unexpected database error occurred. Please contact support.";
    errorDetail =
      config.node_env === "development" ? err.message : null;
  }

  // -----------------------------------------------------------------------
  // Initialization errors (bad DATABASE_URL, unreachable host)
  // -----------------------------------------------------------------------
  else if (err instanceof Prisma.PrismaClientInitializationError) {
    statusCode = httpStatus.BAD_GATEWAY;
    message =
      "Failed to connect to the database. The server may be starting up — please try again shortly.";
    errorDetail =
      config.node_env === "development" ? err.message : null;
  }

  // -----------------------------------------------------------------------
  // Rust panic (extremely rare, indicates engine bug)
  // -----------------------------------------------------------------------
  else if (err instanceof Prisma.PrismaClientRustPanicError) {
    statusCode = httpStatus.INTERNAL_SERVER_ERROR;
    message = "A critical database engine error occurred. The server has been notified.";
    // Always log in prod; never expose details to client
    console.error("[dbErrorHandler] Prisma Rust panic:", err);
    errorDetail = null;
  }

  const body: ErrorResponse = {
    success: false,
    message,
    error: errorDetail,
    ...(code ? { code } : {}),
    ...(config.node_env === "development" && err instanceof Error
      ? { stack: err.stack }
      : {}),
  };

  res.status(statusCode).json(body);
};

export default dbErrorHandler;
