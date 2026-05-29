import { Request } from "express";
import { AuthPayload } from "../middlewares/auth.middleware";

export interface AuthRequest extends Request {
  user: AuthPayload;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  meta?: PaginationMeta | null;
  data: T | null;
}

export interface IGenericErrorMessage {
  path: string | number;
  message: string;
}
