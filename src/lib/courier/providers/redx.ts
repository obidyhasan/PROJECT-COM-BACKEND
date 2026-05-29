import type {
  CourierProvider,
  CourierBookingPayload,
  CourierBookingResult,
  CourierStatusResult,
} from "../interfaces/CourierProvider";

export class RedxProvider implements CourierProvider {
  name = "redx";

  async book(payload: CourierBookingPayload): Promise<CourierBookingResult> {
    // TODO: implement RedX API integration (SRD Phase 7)
    throw new Error("RedX courier: not yet implemented");
  }

  async getStatus(trackingId: string): Promise<CourierStatusResult> {
    throw new Error("RedX courier: not yet implemented");
  }

  async cancelBooking(trackingId: string): Promise<boolean> {
    throw new Error("RedX courier: not yet implemented");
  }
}
