import { prisma } from "@/lib/db/prisma";
import { calculateMatchScore, getDeadlineStatus } from "@/lib/matching/scoring";
import { shouldCreateStrongMatchAlert } from "./rules";

export async function createStrongMatchAlerts(opportunityId: string, type = "New imported matching opportunity") {
  const [opportunity, profiles] = await Promise.all([
    prisma.opportunity.findUniqueOrThrow({ where: { id: opportunityId } }),
    prisma.userProfile.findMany(),
  ]);
  let created = 0;
  for (const profile of profiles) {
    const match = calculateMatchScore(profile, opportunity);
    if (!shouldCreateStrongMatchAlert(match.score)) continue;
    await prisma.notification.upsert({
      where: { dedupeKey: `${type}:${profile.id}:${opportunity.id}` },
      update: {},
      create: {
        userProfileId: profile.id, opportunityId: opportunity.id, type,
        title: `New strong match: ${opportunity.title}`,
        message: `${match.score}% fit based on ${match.matchedFactors.slice(0, 2).join(" and ").toLowerCase()}.`,
        matchScore: match.score, dedupeKey: `${type}:${profile.id}:${opportunity.id}`,
      },
    });
    created++;
  }
  return created;
}

export async function createDeadlineAlerts() {
  const saved = await prisma.savedOpportunity.findMany({
    where: { status: { not: "Applied" } }, include: { opportunity: true },
  });
  let created = 0;
  for (const item of saved) {
    if (getDeadlineStatus(item.opportunity.deadline).level !== "urgent") continue;
    const dedupeKey = `Deadline soon:${item.userProfileId}:${item.opportunityId}`;
    await prisma.notification.upsert({
      where: { dedupeKey }, update: {},
      create: { userProfileId: item.userProfileId, opportunityId: item.opportunityId, type: "Deadline soon", title: `Deadline soon: ${item.opportunity.title}`, message: "A saved opportunity closes within seven days.", matchScore: item.matchScore, dedupeKey },
    });
    created++;
  }
  return created;
}
