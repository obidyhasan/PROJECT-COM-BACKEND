import { Queue } from "bullmq";
import config from "../../app/config";
import type { CapiEvent } from "../meta/capi";

export interface CapiJobData {
  pixelId: string;
  event: CapiEvent;
}

export const capiQueue = new Queue<CapiJobData>("meta-capi", {
  connection: { url: config.redis_url },
  defaultJobOptions: {
    attempts: 5,
    backoff: { type: "exponential", delay: 2000 },
    removeOnComplete: 200,
    removeOnFail: 1000,
  },
});

export async function enqueueCapiEvent(data: CapiJobData): Promise<void> {
  await capiQueue.add("send-capi", data);
}
