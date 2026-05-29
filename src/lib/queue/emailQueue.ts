import { Queue } from "bullmq";
import config from "../../app/config";

export interface EmailJobData {
  to: string;
  subject: string;
  templateName: "otp" | "order_confirmation" | "order_status_update" | "refund";
  variables: Record<string, string | number>;
}

export const emailQueue = new Queue<EmailJobData>("email", {
  connection: { url: config.redis_url },
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: "exponential", delay: 5000 },
    removeOnComplete: 100,
    removeOnFail: 500,
  },
});

export async function enqueueEmail(data: EmailJobData): Promise<void> {
  await emailQueue.add("send-email", data);
}
