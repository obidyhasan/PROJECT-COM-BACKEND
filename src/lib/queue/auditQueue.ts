import { Queue } from "bullmq";
import config from "../../app/config";

export interface AuditJobData {
  adminUserId?: string;
  adminUserName: string;
  adminUserRole: string;
  action: string;
  entityType: string;
  entityId: string;
  entityLabel?: string;
  beforeValue?: unknown;
  afterValue?: unknown;
  ipAddress?: string;
  userAgent?: string;
}

export const auditQueue = new Queue<AuditJobData>("audit", {
  connection: { url: config.redis_url },
  defaultJobOptions: {
    attempts: 2,
    removeOnComplete: 500,
    removeOnFail: 2000,
  },
});

export async function enqueueAuditLog(data: AuditJobData): Promise<void> {
  await auditQueue.add("write-audit", data);
}
