import jwt, { SignOptions } from "jsonwebtoken";
import config from "../../app/config";
import {
  JWT_ACCESS_TTL_SECONDS,
  JWT_REFRESH_TTL_DAYS,
  ADMIN_ACCESS_TTL_SECONDS,
  ADMIN_REFRESH_TTL_DAYS,
} from "../../app/constants";

export interface JwtPayload {
  userId: string;
  role?: string;
}

export function signAccessToken(payload: JwtPayload, isAdmin = false): string {
  const ttl = isAdmin ? ADMIN_ACCESS_TTL_SECONDS : JWT_ACCESS_TTL_SECONDS;
  return jwt.sign(payload, config.jwt_secret, { expiresIn: ttl } as SignOptions);
}

export function signRefreshToken(payload: JwtPayload, isAdmin = false): string {
  const ttlDays = isAdmin ? ADMIN_REFRESH_TTL_DAYS : JWT_REFRESH_TTL_DAYS;
  return jwt.sign(payload, config.jwt_refresh_secret, {
    expiresIn: ttlDays * 24 * 60 * 60,
  } as SignOptions);
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, config.jwt_secret) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, config.jwt_refresh_secret) as JwtPayload;
}
