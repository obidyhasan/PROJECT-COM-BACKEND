// Order status groups — used in queries to batch-filter by lifecycle stage
export const PENDING_ORDER_STATUSES = [
  "incomplete",
  "pending_confirmation",
  "pending_fraud_review",
  "processing",
] as const;

export const ACTIVE_DELIVERY_STATUSES = [
  "courier_assigned",
  "shipped",
] as const;

export const TERMINAL_ORDER_STATUSES = [
  "delivered",
  "cancelled",
  "returned",
  "refunded",
] as const;

// JWT TTLs (seconds)
export const JWT_ACCESS_TTL_SECONDS = 15 * 60;           // 15 min — storefront
export const JWT_REFRESH_TTL_DAYS = 30;                   // 30 days — storefront
export const ADMIN_ACCESS_TTL_SECONDS = 4 * 60 * 60;     // 4 hours — admin
export const ADMIN_REFRESH_TTL_DAYS = 7;                  // 7 days — admin
export const OTP_TTL_SECONDS = 3 * 60;                    // 3 min OTP validity

// Pagination
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 100;

// Fraud detection
export const FRAUD_MIN_ORDERS_THRESHOLD = 3;   // need at least 3 orders before scoring

// Courier
export const COURIER_WEBHOOK_TOLERANCE_SECONDS = 300; // 5 min for webhook replay protection

// File upload
export const MAX_FILE_SIZE_MB = 5;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
