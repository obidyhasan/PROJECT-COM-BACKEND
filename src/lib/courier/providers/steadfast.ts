import config from "../../../app/config";
import type {
  CourierProvider,
  CourierBookingPayload,
  CourierBookingResult,
  CourierStatusResult,
} from "../interfaces/CourierProvider";

const BASE_URL = "https://portal.steadfast.com.bd/api/v1";

export class SteadfastProvider implements CourierProvider {
  name = "steadfast";

  private get headers() {
    return {
      "Content-Type": "application/json",
      "Api-Key": config.steadfast_api_key!,
      "Secret-Key": config.steadfast_secret_key!,
    };
  }

  async book(payload: CourierBookingPayload): Promise<CourierBookingResult> {
    const body = {
      invoice: payload.orderNumber,
      recipient_name: payload.recipientName,
      recipient_phone: payload.recipientPhone,
      recipient_address: payload.deliveryAddress,
      cod_amount: payload.codAmount,
      note: payload.notes ?? "",
    };

    const res = await fetch(`${BASE_URL}/create_order`, {
      method: "POST",
      headers: this.headers,
      body: JSON.stringify(body),
    });

    const data = (await res.json()) as Record<string, unknown>;

    if (!res.ok || data["status"] !== 200) {
      return {
        success: false,
        trackingId: null,
        rawResponse: data,
        errorMessage: String(data["message"] ?? "Steadfast booking failed"),
      };
    }

    const consignment = data["consignment"] as Record<string, unknown>;
    return {
      success: true,
      trackingId: String(consignment["tracking_code"]),
      rawResponse: data,
    };
  }

  async getStatus(trackingId: string): Promise<CourierStatusResult> {
    const res = await fetch(`${BASE_URL}/status_by_trackingcode/${trackingId}`, {
      headers: this.headers,
    });
    const data = (await res.json()) as Record<string, unknown>;
    const raw = String(data["delivery_status"] ?? "");
    return {
      trackingId,
      rawStatus: raw,
      normalizedStatus: this.normalize(raw),
    };
  }

  async cancelBooking(trackingId: string): Promise<boolean> {
    // Steadfast does not offer a programmatic cancel — must be done via portal
    return false;
  }

  private normalize(raw: string): CourierStatusResult["normalizedStatus"] {
    const map: Record<string, CourierStatusResult["normalizedStatus"]> = {
      in_review: "booked",
      accepted: "booked",
      in_transit: "in_transit",
      delivered: "delivered",
      partial_delivered: "delivered",
      cancelled: "cancelled",
      hold: "in_transit",
      in_return: "returned",
      return: "returned",
    };
    return map[raw.toLowerCase()] ?? "in_transit";
  }
}
