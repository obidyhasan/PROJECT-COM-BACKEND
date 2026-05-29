import { createHmac } from "crypto";
import config from "../../app/config";

/**
 * Verify an HMAC-SHA256 webhook signature.
 * Used for internal webhook calls and future courier/payment webhooks
 * that support signature verification.
 */
export function verifyWebhookSignature(
  payload: string,
  signature: string,
  secret?: string
): boolean {
  const key = secret ?? config.webhook_secret ?? "";
  const expected = createHmac("sha256", key).update(payload).digest("hex");
  // Constant-time comparison to prevent timing attacks
  return timingSafeEqual(expected, signature);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}
