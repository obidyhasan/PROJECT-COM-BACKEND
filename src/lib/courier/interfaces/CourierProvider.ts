export interface CourierBookingPayload {
  orderId: string;
  orderNumber: string;
  recipientName: string;
  recipientPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  weightGrams?: number;
  codAmount: number;
  notes?: string;
}

export interface CourierBookingResult {
  success: boolean;
  trackingId: string | null;
  rawResponse: Record<string, unknown>;
  errorMessage?: string;
}

export interface CourierStatusResult {
  trackingId: string;
  rawStatus: string;
  normalizedStatus:
    | "booked"
    | "picked_up"
    | "in_transit"
    | "delivered"
    | "returned"
    | "cancelled";
  courierTimestamp?: Date;
}

export interface CourierProvider {
  name: string;
  book(payload: CourierBookingPayload): Promise<CourierBookingResult>;
  getStatus(trackingId: string): Promise<CourierStatusResult>;
  cancelBooking(trackingId: string): Promise<boolean>;
}
