import { storeConfig } from "../config/store.config";

export type FeatureFlag = keyof typeof storeConfig.features;

/**
 * Check if a feature flag is enabled for this store deployment.
 * Flags live in store.config.ts and are read at runtime.
 *
 * Usage in an API route:
 *   if (!isFeatureEnabled('bkashPayment')) {
 *     return res.status(400).json({ success: false, message: 'bKash not available' });
 *   }
 */
export function isFeatureEnabled(flag: FeatureFlag): boolean {
  return storeConfig.features[flag] === true;
}

/**
 * Assert that a feature is enabled — throws ApiError if not.
 * Convenience wrapper for use inside service/controller layers.
 */
export function requireFeature(flag: FeatureFlag, message?: string): void {
  if (!isFeatureEnabled(flag)) {
    const ApiError = require("../errors/ApiError").default;
    throw new ApiError(400, message ?? `Feature '${flag}' is not available on this store.`);
  }
}
