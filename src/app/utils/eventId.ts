import { randomUUID } from "crypto";

/**
 * Generate a unique event ID for Meta CAPI deduplication.
 * The same event_id must be sent from both the browser pixel and server CAPI.
 * Format: <eventName>_<uuid> — makes logs easier to read.
 */
export function generateEventId(eventName: string): string {
  return `${eventName}_${randomUUID()}`;
}
