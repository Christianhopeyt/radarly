import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { getProfileId } from "@/lib/session";
import { calculateMatchScore } from "@/lib/matching/scoring";
import { generateMatchExplanation } from "@/lib/ai/gemini";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const profileId = await getProfileId(); if (!profileId) return NextResponse.json({ error: "Profile required" }, { status: 401 });
  const { id } = await params;
  const [profile, opportunity] = await Promise.all([prisma.userProfile.findUnique({ where: { id: profileId } }), prisma.opportunity.findUnique({ where: { id } })]);
  if (!profile || !opportunity) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const score = calculateMatchScore(profile, opportunity);
  return NextResponse.json({ score, explanation: await generateMatchExplanation(profile, opportunity, score) });
}
