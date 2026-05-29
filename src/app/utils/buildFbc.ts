/**
 * Build the _fbc cookie value from a fbclid query parameter.
 * Format required by Meta CAPI: fb.1.<timestamp>.<fbclid>
 * SRD Section 12.3
 */
export function buildFbc(fbclid: string, timestampMs?: number): string {
  const ts = timestampMs ?? Date.now();
  return `fb.1.${ts}.${fbclid}`;
}
