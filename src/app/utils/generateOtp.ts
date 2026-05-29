import crypto from "crypto";

/**
 * Generate a cryptographically random numeric OTP of given length.
 * Default length: 6 digits.
 */
export function generateOtp(length = 6): string {
  const max = Math.pow(10, length);
  const otp = crypto.randomInt(0, max);
  return otp.toString().padStart(length, "0");
}
