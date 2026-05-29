import { Queue } from "bullmq";
import config from "../../app/config";

export interface ReportJobData {
  type: "daily_sales" | "weekly_summary" | "low_stock";
  date?: string; // YYYY-MM-DD
  recipientEmails: string[];
}

export const reportQueue = new Queue<ReportJobData>("reports", {
  connection: { url: config.redis_url },
  defaultJobOptions: {
    attempts: 2,
    removeOnComplete: 50,
    removeOnFail: 100,
  },
});

export async function enqueueReport(data: ReportJobData): Promise<void> {
  await reportQueue.add("generate-report", data);
}
