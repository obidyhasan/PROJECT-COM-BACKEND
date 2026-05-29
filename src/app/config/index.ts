import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

export default {
  node_env: process.env.NODE_ENV,
  port: process.env.PORT || 5000,
  database_url: process.env.DATABASE_URL,
  direct_database_url: process.env.DIRECT_DATABASE_URL,
  frontend_url: process.env.FRONTEND_URL || "http://localhost:3000",
  redis_url: process.env.REDIS_URL || "redis://localhost:6379",

  // Auth
  jwt_secret: process.env.JWT_SECRET!,
  jwt_refresh_secret: process.env.JWT_REFRESH_SECRET!,
  admin_invite_secret: process.env.ADMIN_INVITE_SECRET,

  // OTP — SMS
  esms_api_key: process.env.ESMS_API_KEY,
  esms_sender_id: process.env.ESMS_SENDER_ID,

  // OTP — Email
  smtp_host: process.env.SMTP_HOST,
  smtp_port: process.env.SMTP_PORT,
  smtp_user: process.env.SMTP_USER,
  smtp_pass: process.env.SMTP_PASS,
  smtp_from: process.env.SMTP_FROM,

  // Meta
  meta_capi_access_token: process.env.META_CAPI_ACCESS_TOKEN,
  meta_test_event_code: process.env.META_TEST_EVENT_CODE,

  // Couriers
  steadfast_api_key: process.env.STEADFAST_API_KEY,
  steadfast_secret_key: process.env.STEADFAST_SECRET_KEY,
  pathao_client_id: process.env.PATHAO_CLIENT_ID,
  pathao_client_secret: process.env.PATHAO_CLIENT_SECRET,
  pathao_username: process.env.PATHAO_USERNAME,
  pathao_password: process.env.PATHAO_PASSWORD,
  redx_api_key: process.env.REDX_API_KEY,

  // Payments
  sslcommerz_store_id: process.env.SSLCOMMERZ_STORE_ID,
  sslcommerz_store_pass: process.env.SSLCOMMERZ_STORE_PASS,
  sslcommerz_is_live: process.env.SSLCOMMERZ_IS_LIVE === "true",
  bkash_app_key: process.env.BKASH_APP_KEY,
  bkash_app_secret: process.env.BKASH_APP_SECRET,
  bkash_username: process.env.BKASH_USERNAME,
  bkash_password: process.env.BKASH_PASSWORD,
  bkash_is_sandbox: process.env.BKASH_IS_SANDBOX !== "false",

  // Storage
  cloudflare_r2_account_id: process.env.CLOUDFLARE_R2_ACCOUNT_ID,
  cloudflare_r2_access_key_id: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
  cloudflare_r2_secret_access_key: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  cloudflare_r2_bucket_name: process.env.CLOUDFLARE_R2_BUCKET_NAME,

  // Monitoring
  sentry_dsn: process.env.SENTRY_DSN,
  webhook_secret: process.env.WEBHOOK_SECRET,

  // Fraud
  cod_fraud_cancel_rate_threshold: parseFloat(
    process.env.COD_FRAUD_CANCEL_RATE_THRESHOLD || "0.60"
  ),
};
