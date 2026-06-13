import { prisma } from "../lib/db/prisma";
import { runIngestion } from "../lib/ingestion/opportunity-ingestion-service";
import { createDeadlineAlerts } from "../lib/notifications/service";

async function main() {
  const results = await runIngestion(undefined, true);
  const deadlineAlerts = await createDeadlineAlerts();
  console.log(JSON.stringify({ results, deadlineAlerts }, null, 2));
}

main().finally(() => prisma.$disconnect());
