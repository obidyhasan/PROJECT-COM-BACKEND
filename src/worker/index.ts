import "dotenv/config";
import allWorkers from "../lib/queue/worker";

console.log(`🔄 BullMQ Worker process started — ${allWorkers.length} queues registered`);

process.on("SIGTERM", async () => {
  console.log("SIGTERM received — closing workers gracefully...");
  await Promise.all(allWorkers.map((w) => w.close()));
  process.exit(0);
});

process.on("SIGINT", async () => {
  await Promise.all(allWorkers.map((w) => w.close()));
  process.exit(0);
});
