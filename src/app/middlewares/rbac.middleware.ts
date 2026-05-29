import { Request, Response, NextFunction } from "express";
import ApiError from "../errors/ApiError";
import catchAsync from "../shared/catchAsync";
import httpStatus from "http-status";

type AdminRole = "super_admin" | "manager" | "support";

/**
 * Role-Based Access Control middleware for admin routes.
 * Usage: router.delete("/products/:id", adminAuth, rbac("super_admin", "manager"), ...)
 */
const rbac = (...allowedRoles: AdminRole[]) =>
  catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user?.role as AdminRole | undefined;

    if (!userRole || !allowedRoles.includes(userRole)) {
      throw new ApiError(
        httpStatus.FORBIDDEN,
        "You do not have permission to perform this action"
      );
    }
    next();
  });

export default rbac;
