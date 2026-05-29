/**
 * BullMQ worker bootstrap — imported by src/worker/index.ts.
 * Each queue registers its own Worker here.
 */

import { Worker } from "bullmq";
import config from "../../app/config";

const connection = { url: config.redis_url };

// Email worker
export const emailWorker = new Worker(
  "email",
  async (job) => {
    // Business logic lives in the module service layer.
    // This processor is a placeholder — implementation in Phase 2.
    console.log("[EmailWorker] Processing job:", job.id, job.data);
  },
  { connection }
);

// SMS worker
export const smsWorker = new Worker(
  "sms",
  async (job) => {
    console.log("[SmsWorker] Processing job:", job.id, job.data);
  },
  { connection }
);

// Meta CAPI worker
export const capiWorker = new Worker(
  "meta-capi",
  async (job) => {
    console.log("[CapiWorker] Processing job:", job.id, job.data);
  },
  { connection }
);

// Courier booking worker
export const courierWorker = new Worker(
  "courier",
  async (job) => {
    console.log("[CourierWorker] Processing job:", job.id, job.data);
  },
  { connection }
);

// Audit log worker
export const auditWorker = new Worker(
  "audit",
  async (job) => {
    console.log("[AuditWorker] Processing job:", job.id, job.data);
  },
  { connection }
);

// Reports worker
export const reportWorker = new Worker(
  "reports",
  async (job) => {
    console.log("[ReportWorker] Processing job:", job.id, job.data);
  },
  { connection }
);

const allWorkers = [
  emailWorker,
  smsWorker,
  capiWorker,
  courierWorker,
  auditWorker,
  reportWorker,
];

allWorkers.forEach((w) => {
  w.on("failed", (job, err) => {
    console.error(`[Worker:${w.name}] Job ${job?.id} failed:`, err.message);
  });
  w.on("completed", (job) => {
    console.log(`[Worker:${w.name}] Job ${job.id} completed`);
  });
});

export default allWorkers;
