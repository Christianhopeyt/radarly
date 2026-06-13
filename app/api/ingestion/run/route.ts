import { NextResponse } from "next/server";
import { runIngestion } from "@/lib/ingestion/opportunity-ingestion-service";
import { createDeadlineAlerts } from "@/lib/notifications/service";

export const runtime = "nodejs";
export const maxDuration = 300;
export const dynamic = "force-dynamic";

async function runProtectedIngestion(request: Request) {
  const authorization = request.headers.get("authorization");
  const validSecrets = [process.env.CRON_SECRET, process.env.ADMIN_SECRET].filter(Boolean).map(secret => `Bearer ${secret}`);
  if (!validSecrets.includes(authorization ?? "")) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try { return NextResponse.json({ results: await runIngestion(undefined, true), deadlineAlerts: await createDeadlineAlerts() }); }
  catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Ingestion failed" }, { status: 500 }); }
}

export const GET = runProtectedIngestion;
export const POST = runProtectedIngestion;
