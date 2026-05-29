import config from "../../app/config";

const BASE_URL = config.bkash_is_sandbox
  ? "https://tokenized.sandbox.bka.sh/v1.2.0-beta"
  : "https://tokenized.pay.bka.sh/v1.2.0-beta";

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getAuthToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.token;
  }

  const res = await fetch(`${BASE_URL}/tokenized/checkout/token/grant`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      username: config.bkash_username!,
      password: config.bkash_password!,
    },
    body: JSON.stringify({
      app_key: config.bkash_app_key,
      app_secret: config.bkash_app_secret,
    }),
  });

  const data = (await res.json()) as Record<string, unknown>;
  if (data["statusCode"] !== "0000") {
    throw new Error(`bKash token grant failed: ${data["statusMessage"]}`);
  }

  const token = String(data["id_token"]);
  const expiresIn = Number(data["expires_in"] ?? 3600) * 1000;
  cachedToken = { token, expiresAt: Date.now() + expiresIn - 60_000 };
  return token;
}

export async function createBkashPayment(
  amount: number,
  orderId: string,
  callbackUrl: string
): Promise<{ bkashURL: string; paymentID: string }> {
  const token = await getAuthToken();

  const res = await fetch(`${BASE_URL}/tokenized/checkout/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: token,
      "X-APP-Key": config.bkash_app_key!,
    },
    body: JSON.stringify({
      mode: "0011",
      payerReference: orderId,
      callbackURL: callbackUrl,
      amount: amount.toFixed(2),
      currency: "BDT",
      intent: "sale",
      merchantInvoiceNumber: orderId,
    }),
  });

  const data = (await res.json()) as Record<string, unknown>;
  if (data["statusCode"] !== "0000") {
    throw new Error(`bKash create payment failed: ${data["statusMessage"]}`);
  }

  return {
    bkashURL: String(data["bkashURL"]),
    paymentID: String(data["paymentID"]),
  };
}

export async function executeBkashPayment(
  paymentId: string
): Promise<Record<string, unknown>> {
  const token = await getAuthToken();

  const res = await fetch(`${BASE_URL}/tokenized/checkout/execute`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: token,
      "X-APP-Key": config.bkash_app_key!,
    },
    body: JSON.stringify({ paymentID: paymentId }),
  });

  return res.json() as Promise<Record<string, unknown>>;
}

export async function refundBkashPayment(
  paymentId: string,
  trxId: string,
  amount: number,
  reason: string
): Promise<Record<string, unknown>> {
  const token = await getAuthToken();

  const res = await fetch(`${BASE_URL}/tokenized/checkout/payment/refund`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: token,
      "X-APP-Key": config.bkash_app_key!,
    },
    body: JSON.stringify({
      paymentID: paymentId,
      trxID: trxId,
      amount: amount.toFixed(2),
      reason,
      sku: "refund",
    }),
  });

  return res.json() as Promise<Record<string, unknown>>;
}
