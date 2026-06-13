import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { getProfileId } from "@/lib/session";
export async function GET() {
  const id = await getProfileId(); if (!id) return NextResponse.json([]);
  return NextResponse.json(await prisma.notification.findMany({ where: { userProfileId: id }, orderBy: { createdAt: "desc" }, take: 50 }));
}
