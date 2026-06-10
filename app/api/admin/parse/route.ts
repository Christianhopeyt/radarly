import { NextResponse } from "next/server";
import { parseOpportunityText } from "@/lib/ai/gemini";
import { hasAdminAccess } from "@/lib/session";
export async function POST(request: Request) {
  if (!await hasAdminAccess()) return NextResponse.json({ error: "Admin access required" }, { status: 401 });
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ error: "Gemini is not configured. Enter the opportunity manually." }, { status: 503 });
  try { const { raw } = await request.json(); return NextResponse.json(await parseOpportunityText(String(raw))); }
  catch { return NextResponse.json({ error: "Gemini could not extract a valid opportunity. Review the raw text and try again." }, { status: 422 }); }
}
