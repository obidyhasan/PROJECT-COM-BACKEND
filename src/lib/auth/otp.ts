import config from "../../app/config";

interface EsmsSendOptions {
  phone: string;
  message: string;
}

/**
 * Send OTP via SMS using eSMS Bangladesh.
 * SRD Section 10.1
 */
export async function sendSmOtp({ phone, message }: EsmsSendOptions): Promise<void> {
  const payload = {
    api_key: config.esms_api_key,
    api_secret: config.esms_sender_id,
    type: "text",
    contacts: phone,
    senderid: config.esms_sender_id,
    msg: message,
  };

  const res = await fetch("https://esms.mimsms.com/smsapi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`eSMS API error: ${res.status}`);
  }
}

/**
 * Send OTP via email (Nodemailer/Resend SMTP).
 * SRD Section 10.2
 */
export async function sendEmailOtp(to: string, otp: string): Promise<void> {
  // Implementation in auth.service.ts — Nodemailer transporter created there
  // This stub is a placeholder for the direct send helper
  throw new Error("sendEmailOtp: not yet implemented");
}
