import { Queue } from "bullmq";
import config from "../../app/config";

export interface SmsJobData {
  phone: string;
  message: string;
  templateName?: "otp" | "order_confirmation" | "order_status_update";
}

export const smsQueue = new Queue<SmsJobData>("sms", {
  connection: { url: config.redis_url },
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: "exponential", delay: 5000 },
    removeOnComplete: 100,
    removeOnFail: 500,
  },
});

export async function enqueueSms(data: SmsJobData): Promise<void> {
  await smsQueue.add("send-sms", data);
}
