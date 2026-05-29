import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import config from "../config";
import ApiError from "../errors/ApiError";
import catchAsync from "../shared/catchAsync";
import httpStatus from "http-status";

export interface AuthPayload {
  userId: string;
  role?: string;
  iat?: number;
  exp?: number;
}

// Extend Express Request
declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

/**
 * Storefront user auth — validates JWT from Authorization: Bearer <token>
 */
const auth = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "You are not authorized");
  }

  const decoded = jwt.verify(token, config.jwt_secret) as AuthPayload;
  req.user = decoded;
  next();
});

/**
 * Optional auth — attaches user if token present, continues if not.
 * Use for endpoints that behave differently for authenticated users.
 */
const optionalAuth = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (token) {
    try {
      const decoded = jwt.verify(token, config.jwt_secret) as AuthPayload;
      req.user = decoded;
    } catch {
      // Silently ignore invalid token for optional auth
    }
  }
  next();
});

export default auth;
export { optionalAuth };
