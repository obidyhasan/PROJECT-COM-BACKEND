import { Request, Response, NextFunction } from "express";

/**
 * Audit log middleware — populated by the auditLog module service.
 * This middleware seeds req with metadata; actual DB write happens in the service layer
 * so we have the entity context (id, label, before/after values).
 */
export const auditContext = (req: Request, res: Response, next: NextFunction) => {
  (req as Request & { auditMeta: Record<string, unknown> }).auditMeta = {
    ipAddress: req.ip,
    userAgent: req.headers["user-agent"],
  };
  next();
};
