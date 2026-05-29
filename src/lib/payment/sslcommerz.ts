import config from "../../app/config";

const BASE_URL = config.sslcommerz_is_live
  ? "https://securepay.sslcommerz.com"
  : "https://sandbox.sslcommerz.com";

export interface SslCommerzInitPayload {
  orderId: string;
  amount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  successUrl: string;
  failUrl: string;
  cancelUrl: string;
  ipnUrl: string;
}

export interface SslCommerzInitResult {
  gatewayUrl: string;
  sessionKey: string;
}

export async function initiateSslCommerzPayment(
  payload: SslCommerzInitPayload
): Promise<SslCommerzInitResult> {
  const body = new URLSearchParams({
    store_id: config.sslcommerz_store_id!,
    store_passwd: config.sslcommerz_store_pass!,
    total_amount: payload.amount.toString(),
    currency: "BDT",
    tran_id: payload.orderId,
    success_url: payload.successUrl,
    fail_url: payload.failUrl,
    cancel_url: payload.cancelUrl,
    ipn_url: payload.ipnUrl,
    cus_name: payload.customerName,
    cus_email: payload.customerEmail,
    cus_phone: payload.customerPhone,
    cus_add1: "Bangladesh",
    cus_city: "Dhaka",
    cus_country: "Bangladesh",
    shipping_method: "NO",
    product_name: "Order",
    product_category: "E-commerce",
    product_profile: "general",
  });

  const res = await fetch(`${BASE_URL}/gwprocess/v4/api.php`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const data = (await res.json()) as Record<string, unknown>;

  if (data["status"] !== "SUCCESS") {
    throw new Error(`SSLCommerz init failed: ${data["failedreason"]}`);
  }

  return {
    gatewayUrl: String(data["GatewayPageURL"]),
    sessionKey: String(data["sessionkey"]),
  };
}

export async function validateSslCommerzPayment(
  valId: string
): Promise<Record<string, unknown>> {
  const url = new URL(`${BASE_URL}/validator/api/validationserverAPI.php`);
  url.searchParams.set("val_id", valId);
  url.searchParams.set("store_id", config.sslcommerz_store_id!);
  url.searchParams.set("store_passwd", config.sslcommerz_store_pass!);
  url.searchParams.set("format", "json");

  const res = await fetch(url.toString());
  return res.json() as Promise<Record<string, unknown>>;
}
