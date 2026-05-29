import crypto from "crypto";

/**
 * One-way hash an OTP code for safe storage.
 * Uses SHA-256 — no salt needed since OTPs are short-lived and brute-forcing
 * the full space is the primary concern, addressed by attempt limits.
 */
export function hashOtp(otp: string): string {
  return crypto.createHash("sha256").update(otp).digest("hex");
}

export function verifyOtp(plain: string, hash: string): boolean {
  return hashOtp(plain) === hash;
}
