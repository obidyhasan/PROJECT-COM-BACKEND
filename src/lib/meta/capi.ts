import config from "../../app/config";
import { generateEventId } from "../../app/utils/eventId";

const CAPI_URL = "https://graph.facebook.com/v19.0";

export interface CapiUserData {
  phone?: string;
  email?: string;
  fbp?: string;
  fbc?: string;
  clientIpAddress?: string;
  clientUserAgent?: string;
}

export interface CapiCustomData {
  value?: number;
  currency?: string;
  contentIds?: string[];
  numItems?: number;
  orderId?: string;
  searchString?: string;
}

export interface CapiEvent {
  eventName: string;
  eventTime?: number;
  eventId: string;
  sourceUrl?: string;
  userData: CapiUserData;
  customData?: CapiCustomData;
}

export async function sendCapiEvent(
  pixelId: string,
  event: CapiEvent
): Promise<void> {
  if (!config.meta_capi_access_token) return;

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: event.eventName,
        event_time: event.eventTime ?? Math.floor(Date.now() / 1000),
        event_id: event.eventId,
        action_source: "website",
        event_source_url: event.sourceUrl,
        user_data: buildUserData(event.userData),
        custom_data: buildCustomData(event.customData),
      },
    ],
  };

  if (config.meta_test_event_code) {
    payload["test_event_code"] = config.meta_test_event_code;
  }

  const url = new URL(`${CAPI_URL}/${pixelId}/events`);
  url.searchParams.set("access_token", config.meta_capi_access_token);

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Meta CAPI error: ${err}`);
  }
}

function buildUserData(u: CapiUserData): Record<string, unknown> {
  const d: Record<string, unknown> = {};
  if (u.phone) d["ph"] = hashValue(normalizePhone(u.phone));
  if (u.email) d["em"] = hashValue(u.email.toLowerCase().trim());
  if (u.fbp) d["fbp"] = u.fbp;
  if (u.fbc) d["fbc"] = u.fbc;
  if (u.clientIpAddress) d["client_ip_address"] = u.clientIpAddress;
  if (u.clientUserAgent) d["client_user_agent"] = u.clientUserAgent;
  return d;
}

function buildCustomData(c?: CapiCustomData): Record<string, unknown> {
  if (!c) return {};
  const d: Record<string, unknown> = {};
  if (c.value !== undefined) d["value"] = c.value;
  if (c.currency) d["currency"] = c.currency;
  if (c.contentIds?.length) d["content_ids"] = c.contentIds;
  if (c.numItems !== undefined) d["num_items"] = c.numItems;
  if (c.orderId) d["order_id"] = c.orderId;
  if (c.searchString) d["search_string"] = c.searchString;
  return d;
}

function normalizePhone(phone: string): string {
  // BD numbers: strip leading 0, prepend +880
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("880")) return `+${digits}`;
  if (digits.startsWith("0")) return `+880${digits.slice(1)}`;
  return `+880${digits}`;
}

import { createHash } from "crypto";

function hashValue(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export { generateEventId };
