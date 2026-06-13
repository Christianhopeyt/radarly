import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { getProfileId } from "@/lib/session";
import { pushSubscriptionSchema } from "@/lib/validation/schemas";
export async function POST(request: Request) {
  const userProfileId = await getProfileId(); if (!userProfileId) return NextResponse.json({ error: "Profile required" }, { status: 401 });
  try {
    const data = pushSubscriptionSchema.parse(await request.json());
    await prisma.pushSubscription.upsert({ where: { endpoint: data.endpoint }, update: { p256dh: data.keys.p256dh, auth: data.keys.auth, userProfileId }, create: { endpoint: data.endpoint, p256dh: data.keys.p256dh, auth: data.keys.auth, userProfileId } });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Invalid push subscription" }, { status: 422 }); }
}
