import { prisma } from "@/lib/db/prisma";
import { getProfileId } from "@/lib/session";

export async function getCurrentProfile() {
  const id = await getProfileId();
  return id ? prisma.userProfile.findUnique({ where: { id } }) : null;
}
export const getOpportunities = () => prisma.opportunity.findMany({ where: { isVisible: true }, orderBy: { deadline: "asc" } });
export const getOpportunity = (id: string) => prisma.opportunity.findFirst({ where: { id, isVisible: true } });
export async function getSaved() {
  const id = await getProfileId();
  return id ? prisma.savedOpportunity.findMany({ where: { userProfileId: id }, include: { opportunity: true }, orderBy: { updatedAt: "desc" } }) : [];
}
