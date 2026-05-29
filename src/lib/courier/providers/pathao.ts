import type {
  CourierProvider,
  CourierBookingPayload,
  CourierBookingResult,
  CourierStatusResult,
} from "../interfaces/CourierProvider";

export class PathaoProvider implements CourierProvider {
  name = "pathao";

  async book(payload: CourierBookingPayload): Promise<CourierBookingResult> {
    // TODO: implement Pathao PGW integration (SRD Phase 7)
    throw new Error("Pathao courier: not yet implemented");
  }

  async getStatus(trackingId: string): Promise<CourierStatusResult> {
    throw new Error("Pathao courier: not yet implemented");
  }

  async cancelBooking(trackingId: string): Promise<boolean> {
    throw new Error("Pathao courier: not yet implemented");
  }
}
