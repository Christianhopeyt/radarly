import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { getProfileId } from "@/lib/session";
export async function PATCH(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const profileId = await getProfileId(); if (!profileId) return NextResponse.json({ error: "Profile required" }, { status: 401 });
  const { id } = await params; await prisma.notification.updateMany({ where: { id, userProfileId: profileId }, data: { readAt: new Date() } });
  return NextResponse.json({ ok: true });
}
