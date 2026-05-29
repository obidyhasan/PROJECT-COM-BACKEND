import { Queue } from "bullmq";
import config from "../../app/config";
import type { CourierName } from "../courier/factory";
import type { CourierBookingPayload } from "../courier/interfaces/CourierProvider";

export interface CourierJobData {
  courierName: CourierName;
  payload: CourierBookingPayload;
  assignmentId: string;
}

export const courierQueue = new Queue<CourierJobData>("courier", {
  connection: { url: config.redis_url },
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: "exponential", delay: 10_000 },
    removeOnComplete: 100,
    removeOnFail: 500,
  },
});

export async function enqueueCourierBooking(data: CourierJobData): Promise<void> {
  await courierQueue.add("book-courier", data);
}
